import { timingSafeEqual } from 'crypto';

/**
 * Compares header x-api-key with configured key using constant-time equality.
 * Returns false if either value is missing.
 */
export function isValidMcpApiKey(
  headerValue: string | string[] | undefined,
  configuredKey: string | undefined,
): boolean {
  if (!configuredKey) return false;
  const provided = Array.isArray(headerValue) ? headerValue[0] : headerValue;
  if (!provided) return false;

  const a = Buffer.from(provided);
  const b = Buffer.from(configuredKey);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}
