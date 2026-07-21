import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { mkdirSync } from 'node:fs';
import {
  Logger,
  Injectable,
  BadGatewayException,
  GatewayTimeoutException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  Agent,
  CursorAgentError,
  type Run,
  type SDKAgent,
} from '@cursor/sdk';
import { buildChatPrompt } from '@chat/infrastructure/prompts/chat.prompt';
import type { AskDtoInterface } from '@chat/domain/dto/ask.dto.interface';
import type { AskResultInterface } from '@chat/domain/entities/ask-result.interface';
import { getCorrelationId } from '@shared/infrastructure/context/correlation.context';
import type { ChatStreamEventInterface } from '@chat/domain/entities/chat-stream-event.interface';
import type { ChatAgentInterface } from '@chat/domain/services/chat-agent.interface';

@Injectable()
export class CursorAgentAdapter implements ChatAgentInterface {
  private readonly logger = new Logger(CursorAgentAdapter.name);
  private readonly cursorApiKey: string;
  private readonly cursorModel: string;
  private readonly mcpPublicUrl: string;
  private readonly mcpInboundApiKey: string;
  private readonly chatTimeoutMs: number;
  private readonly agentCwd: string;

  constructor(private readonly configService: ConfigService) {
    this.cursorApiKey = this.configService.get<string>('cursor_api_key') ?? '';
    this.cursorModel =
      this.configService.get<string>('cursor_model') ?? 'composer-2.5';
    this.mcpPublicUrl =
      this.configService.get<string>('mcp_public_url') ??
      'http://127.0.0.1:3100/mcp';
    this.mcpInboundApiKey =
      this.configService.get<string>('mcp_inbound_api_key') ?? '';
    this.chatTimeoutMs =
      this.configService.get<number>('chat_timeout_ms') ?? 120_000;
    this.agentCwd = join(tmpdir(), 'mcp-asdeporte-chat');
    mkdirSync(this.agentCwd, { recursive: true });
  }

  async ask(params: AskDtoInterface): Promise<AskResultInterface> {
    this.assertCursorConfigured();
    const agent = await this.createAgent();
    try {
      const run = await agent.send(buildChatPrompt(params), {
        mcpServers: this.mcpServers(),
      });
      this.logRun('ask', agent.agentId, run.id, params.userid);
      const result = await this.waitWithTimeout(run, 'ask');
      if (result.status === 'error') {
        throw new BadGatewayException(
          result.error?.message ?? `Cursor run failed (${result.id})`,
        );
      }
      this.logger.log(
        `${this.logPrefix()} ask finished agentId=${agent.agentId} runId=${result.id} status=${result.status}`,
      );
      return {
        answer: result.result ?? '',
        runId: result.id,
        agentId: agent.agentId,
      };
    } catch (error) {
      this.rethrowMapped(error);
    } finally {
      await this.disposeAgent(agent);
    }
  }

  async *askStream(
    params: AskDtoInterface,
    signal?: AbortSignal,
  ): AsyncGenerator<ChatStreamEventInterface> {
    this.assertCursorConfigured();
    const agent = await this.createAgent();
    const queue: ChatStreamEventInterface[] = [];
    let notify: (() => void) | undefined;
    let finished = false;
    let waitError: unknown;

    const wake = () => {
      notify?.();
      notify = undefined;
    };

    const enqueue = (event: ChatStreamEventInterface) => {
      queue.push(event);
      wake();
    };

    let run: Run | undefined;
    const onAbort = () => {
      if (run?.supports('cancel')) {
        void run.cancel().catch(() => undefined);
      }
      wake();
    };

    try {
      run = await agent.send(buildChatPrompt(params), {
        mcpServers: this.mcpServers(),
        onDelta: ({ update }) => {
          if (update.type === 'text-delta' && update.text) {
            enqueue({ type: 'token', data: update.text });
          }
        },
      });
      this.logRun('stream', agent.agentId, run.id, params.userid);

      signal?.addEventListener('abort', onAbort, { once: true });

      const waitPromise = this.waitWithTimeout(run, 'stream')
        .then((result) => {
          if (result.status === 'error') {
            enqueue({
              type: 'error',
              data:
                result.error?.message ?? `Cursor run failed (${result.id})`,
            });
          } else {
            enqueue({
              type: 'done',
              data: JSON.stringify({
                answer: result.result ?? '',
                runId: result.id,
                agentId: agent.agentId,
              }),
            });
          }
          this.logger.log(
            `${this.logPrefix()} stream finished agentId=${agent.agentId} runId=${result.id} status=${result.status}`,
          );
        })
        .catch((error: unknown) => {
          waitError = error;
          if (error instanceof GatewayTimeoutException) {
            enqueue({ type: 'error', data: error.message });
            return;
          }
          if (error instanceof CursorAgentError) {
            enqueue({ type: 'error', data: error.message });
            return;
          }
          enqueue({
            type: 'error',
            data: error instanceof Error ? error.message : String(error),
          });
        })
        .finally(() => {
          finished = true;
          wake();
        });

      while (!finished || queue.length > 0) {
        if (signal?.aborted) {
          if (run.supports('cancel')) {
            await run.cancel().catch(() => undefined);
          }
          this.logger.warn(
            `${this.logPrefix()} stream aborted by client agentId=${agent.agentId} runId=${run.id}`,
          );
          break;
        }

        if (queue.length === 0) {
          await new Promise<void>((resolve) => {
            notify = resolve;
          });
          continue;
        }

        yield queue.shift()!;
      }

      await waitPromise;

      if (
        waitError &&
        !(waitError instanceof CursorAgentError) &&
        !(waitError instanceof GatewayTimeoutException)
      ) {
        throw waitError;
      }
    } catch (error) {
      if (error instanceof CursorAgentError) {
        yield { type: 'error', data: error.message };
        return;
      }
      throw error;
    } finally {
      signal?.removeEventListener('abort', onAbort);
      await this.disposeAgent(agent);
    }
  }

  private assertCursorConfigured(): void {
    if (!this.cursorApiKey) {
      throw new ServiceUnavailableException(
        'CURSOR_API_KEY is not configured',
      );
    }
    if (!this.mcpInboundApiKey) {
      throw new ServiceUnavailableException(
        'MCP_INBOUND_APIKEY is not configured',
      );
    }
  }

  private async createAgent(): Promise<SDKAgent> {
    try {
      return await Agent.create({
        apiKey: this.cursorApiKey,
        model: { id: this.cursorModel },
        local: {
          cwd: this.agentCwd,
          settingSources: [],
        },
        mcpServers: this.mcpServers(),
      });
    } catch (error) {
      this.rethrowMapped(error);
    }
  }

  private mcpServers() {
    return {
      'mcp-asdeporte': {
        type: 'http' as const,
        url: this.mcpPublicUrl,
        headers: {
          'x-api-key': this.mcpInboundApiKey,
        },
      },
    };
  }

  private waitWithTimeout(run: Run, label: string) {
    return new Promise<Awaited<ReturnType<Run['wait']>>>((resolve, reject) => {
      const timer = setTimeout(() => {
        if (run.supports('cancel')) {
          void run.cancel().catch(() => undefined);
        }
        reject(
          new GatewayTimeoutException(
            `Chat ${label} timeout after ${this.chatTimeoutMs}ms (runId=${run.id})`,
          ),
        );
      }, this.chatTimeoutMs);

      run
        .wait()
        .then((result) => {
          clearTimeout(timer);
          resolve(result);
        })
        .catch((error: unknown) => {
          clearTimeout(timer);
          reject(error);
        });
    });
  }

  private logRun(
    mode: 'ask' | 'stream',
    agentId: string,
    runId: string,
    userid: string,
  ): void {
    this.logger.log(
      `${this.logPrefix()} ${mode} started agentId=${agentId} runId=${runId} userid=${userid}`,
    );
  }

  private logPrefix(): string {
    const correlationId = getCorrelationId();
    return correlationId ? `[correlationId=${correlationId}]` : '[]';
  }

  private async disposeAgent(agent: SDKAgent): Promise<void> {
    try {
      await agent[Symbol.asyncDispose]();
    } catch (error) {
      this.logger.warn(
        `${this.logPrefix()} Failed to dispose Cursor agent ${agent.agentId}: ${
          error instanceof Error ? error.message : String(error)
        }`,
      );
    }
  }

  private rethrowMapped(error: unknown): never {
    if (
      error instanceof BadGatewayException ||
      error instanceof ServiceUnavailableException ||
      error instanceof GatewayTimeoutException
    ) {
      throw error;
    }
    if (error instanceof CursorAgentError) {
      this.logger.error(
        `${this.logPrefix()} CursorAgentError: ${error.message} retryable=${error.isRetryable}`,
      );
      throw new BadGatewayException(error.message);
    }
    throw error;
  }
}
