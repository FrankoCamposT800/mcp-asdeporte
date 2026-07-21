import {
  BadGatewayException,
  GatewayTimeoutException,
  HttpException,
  ServiceUnavailableException,
  UnauthorizedException,
} from '@nestjs/common';

/**
 * Maps upstream HTTP failures to Nest exceptions the MCP layer can surface cleanly.
 */
export function throwUpstreamHttpError(
  source: string,
  status: number,
  body?: string,
): never {
  const detail = body ? truncate(body) : undefined;
  const message = detail
    ? `${source} upstream error ${status}: ${detail}`
    : `${source} upstream error ${status}`;

  if (status === 401 || status === 403) {
    throw new UnauthorizedException(message);
  }
  if (status === 408 || status === 504) {
    throw new GatewayTimeoutException(message);
  }
  if (status === 503) {
    throw new ServiceUnavailableException(message);
  }
  throw new BadGatewayException(message);
}

export function throwUpstreamTimeout(source: string): never {
  throw new GatewayTimeoutException(`${source} upstream timeout`);
}

export function throwUpstreamGraphqlErrors(
  messages: string[],
): never {
  throw new BadGatewayException(
    `Upstream GraphQL: ${messages.map(truncate).join('; ')}`,
  );
}

export function isAbortError(error: unknown): boolean {
  return (
    error instanceof Error &&
    (error.name === 'AbortError' || error.message.includes('aborted'))
  );
}

export function rethrowIfHttpException(error: unknown): void {
  if (error instanceof HttpException) throw error;
}

function truncate(value: string, max = 300): string {
  const cleaned = value.replace(/\s+/g, ' ').trim();
  return cleaned.length > max ? `${cleaned.slice(0, max)}…` : cleaned;
}
