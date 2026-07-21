import {
  BadRequestException,
  Body,
  Controller,
  Header,
  Inject,
  Post,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import { ThrottlerGuard } from '@nestjs/throttler';
import { z } from 'zod';
import type { Request, Response } from 'express';
import { McpAuthGuard } from '@shared/infrastructure/guards/mcp-auth.guard';
import {
  ASK_SERVICE,
  type AskServiceInterface,
} from '@chat/domain/services/ask-service.interface';
import {
  ASK_STREAM_SERVICE,
  type AskStreamServiceInterface,
} from '@chat/domain/services/ask-stream-service.interface';
import type { AskDtoInterface } from '@chat/domain/dto/ask.dto.interface';

const askBodySchema = z.object({
  question: z.string().min(1),
  userid: z.string().uuid(),
});

function parseAskBody(body: unknown): AskDtoInterface {
  const parsed = askBodySchema.safeParse(body);
  if (!parsed.success) {
    throw new BadRequestException(
      parsed.error.issues.map((i) => i.message).join('; '),
    );
  }
  return parsed.data;
}

/**
 * HTTP chat endpoints.
 * Auth: header x-api-key = MCP_INBOUND_APIKEY (same as /mcp).
 */
@Controller('chat')
@UseGuards(McpAuthGuard, ThrottlerGuard)
export class AskController {
  constructor(
    @Inject(ASK_SERVICE)
    private readonly askService: AskServiceInterface,
    @Inject(ASK_STREAM_SERVICE)
    private readonly askStreamService: AskStreamServiceInterface,
  ) {}

  @Post('ask')
  async ask(@Body() body: unknown) {
    const params = parseAskBody(body);
    return this.askService.run(params);
  }

  @Post('ask/stream')
  @Header('Content-Type', 'text/event-stream')
  @Header('Cache-Control', 'no-cache')
  @Header('Connection', 'keep-alive')
  async askStream(
    @Body() body: unknown,
    @Req() req: Request,
    @Res() res: Response,
  ): Promise<void> {
    const params = parseAskBody(body);
    const abort = new AbortController();

    const onClose = () => {
      if (!res.writableEnded) {
        abort.abort();
      }
    };
    req.on('close', onClose);

    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders?.();

    try {
      for await (const event of this.askStreamService.run(
        params,
        abort.signal,
      )) {
        if (abort.signal.aborted || res.writableEnded) {
          break;
        }
        res.write(
          `event: ${event.type}\ndata: ${JSON.stringify(event.data)}\n\n`,
        );
      }
      if (!res.writableEnded) {
        res.end();
      }
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unknown stream error';
      if (!res.writableEnded) {
        res.write(`event: error\ndata: ${JSON.stringify(message)}\n\n`);
        res.end();
      }
    } finally {
      req.off('close', onClose);
    }
  }
}
