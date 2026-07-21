import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TypesenseSearchParamsInterface } from '@shared/domain/entities/typesense-search-params.interface';
import { getCorrelationId } from '@shared/infrastructure/context/correlation.context';
import { CORRELATION_ID_HEADER } from '@shared/infrastructure/middleware/correlation-id.middleware';
import {
  isAbortError,
  rethrowIfHttpException,
  throwUpstreamHttpError,
  throwUpstreamTimeout,
} from '@shared/infrastructure/http/upstream-error.util';

/**
 * REST client for event Typesense search endpoint.
 * GET {EVENT_BASE_URL}/v2/event/typesense/search
 */
@Injectable()
export class TypesenseClient {
  private readonly logger = new Logger(TypesenseClient.name);
  private readonly mcpApiKey: string | undefined;
  private readonly eventBaseUrl: string;
  private readonly timeoutMs: number;

  constructor(private readonly configService: ConfigService) {
    this.mcpApiKey = this.configService.get<string>('mcp_api_key');
    this.eventBaseUrl = this.configService.get<string>('event_base_url') ?? '';
    this.timeoutMs =
      this.configService.get<number>('upstream_timeout_ms') ?? 10_000;
  }

  async search(params: TypesenseSearchParamsInterface): Promise<unknown> {
    const url = new URL(
      `${this.eventBaseUrl.replace(/\/$/, '')}/v2/event/typesense/search`,
    );
    url.searchParams.set('q', params.q);
    if (params.query_by) url.searchParams.set('query_by', params.query_by);
    if (params.filter_by) url.searchParams.set('filter_by', params.filter_by);
    if (params.sort_by) url.searchParams.set('sort_by', params.sort_by);
    if (params.page != null) url.searchParams.set('page', String(params.page));
    if (params.per_page != null) {
      url.searchParams.set('per_page', String(params.per_page));
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.timeoutMs);

    try {
      const response = await fetch(url.toString(), {
        method: 'GET',
        headers: this.buildHeaders(),
        signal: controller.signal,
      });

      if (!response.ok) {
        const body = await response.text();
        this.logger.error(`Typesense HTTP ${response.status}: ${body}`);
        throwUpstreamHttpError('Typesense', response.status, body);
      }

      return response.json();
    } catch (error) {
      rethrowIfHttpException(error);
      if (isAbortError(error)) throwUpstreamTimeout('Typesense');
      this.logger.error(
        `Typesense request failed: ${error instanceof Error ? error.message : error}`,
      );
      throwUpstreamHttpError('Typesense', 502);
    } finally {
      clearTimeout(timer);
    }
  }

  private buildHeaders(): Record<string, string> {
    const headers: Record<string, string> = {
      'x-api-key': this.mcpApiKey ?? '',
      'x-asd-lang': 'es',
    };
    const correlationId = getCorrelationId();
    if (correlationId) headers[CORRELATION_ID_HEADER] = correlationId;
    return headers;
  }
}
