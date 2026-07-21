import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { GraphqlRequestOptionsInterface } from '@shared/domain/entities/graphql-request-options.interface';
import { getCorrelationId } from '@shared/infrastructure/context/correlation.context';
import { CORRELATION_ID_HEADER } from '@shared/infrastructure/middleware/correlation-id.middleware';
import {
  isAbortError,
  rethrowIfHttpException,
  throwUpstreamGraphqlErrors,
  throwUpstreamHttpError,
  throwUpstreamTimeout,
} from '@shared/infrastructure/http/upstream-error.util';

/**
 * Thin GraphQL HTTP client. Sends x-api-key (MCP_APIKEY) to upstream micros.
 */
@Injectable()
export class GraphqlClient {
  private readonly logger = new Logger(GraphqlClient.name);
  private readonly mcpApiKey: string | undefined;
  private readonly timeoutMs: number;

  constructor(private readonly configService: ConfigService) {
    this.mcpApiKey = this.configService.get<string>('mcp_api_key');
    this.timeoutMs =
      this.configService.get<number>('upstream_timeout_ms') ?? 10_000;
  }

  async request<T = unknown>(
    options: GraphqlRequestOptionsInterface,
  ): Promise<T> {
    const path = options.path ?? '/_/graphql';
    const url = `${options.baseUrl.replace(/\/$/, '')}${path}`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.timeoutMs);

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: this.buildHeaders(),
        body: JSON.stringify({
          query: options.query,
          variables: options.variables ?? {},
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        const body = await response.text();
        this.logger.error(`GraphQL HTTP ${response.status}: ${body}`);
        throwUpstreamHttpError('GraphQL', response.status, body);
      }

      const json = (await response.json()) as {
        data?: T;
        errors?: Array<{ message: string }>;
      };

      if (json.errors?.length) {
        this.logger.error(`GraphQL errors: ${JSON.stringify(json.errors)}`);
        throwUpstreamGraphqlErrors(json.errors.map((e) => e.message));
      }

      return json.data as T;
    } catch (error) {
      rethrowIfHttpException(error);
      if (isAbortError(error)) throwUpstreamTimeout('GraphQL');
      this.logger.error(
        `GraphQL request failed: ${error instanceof Error ? error.message : error}`,
      );
      throwUpstreamHttpError('GraphQL', 502);
    } finally {
      clearTimeout(timer);
    }
  }

  private buildHeaders(): Record<string, string> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'x-api-key': this.mcpApiKey ?? '',
      'x-asd-lang': 'es',
    };
    const correlationId = getCorrelationId();
    if (correlationId) headers[CORRELATION_ID_HEADER] = correlationId;
    return headers;
  }
}
