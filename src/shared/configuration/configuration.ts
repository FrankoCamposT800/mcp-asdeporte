export const configuration = () => ({
  node_env: process.env.NODE_ENV,
  port: Number(process.env.PORT ?? 3100),
  event_base_url: process.env.EVENT_BASE_URL ?? '',
  inscription_base_url: process.env.INSCRIPTION_BASE_URL ?? '',
  mcp_api_key: process.env.MCP_APIKEY,
  mcp_inbound_api_key: process.env.MCP_INBOUND_APIKEY,
  upstream_timeout_ms: Number(process.env.UPSTREAM_TIMEOUT_MS ?? 10_000),
  rate_limit_ttl_ms: Number(process.env.RATE_LIMIT_TTL_MS ?? 60_000),
  rate_limit_limit: Number(process.env.RATE_LIMIT_LIMIT ?? 60),
  cursor_api_key: process.env.CURSOR_API_KEY ?? '',
  cursor_model: process.env.CURSOR_MODEL ?? 'composer-2.5',
  mcp_public_url:
    process.env.MCP_PUBLIC_URL ?? 'http://127.0.0.1:3100/mcp',
  chat_timeout_ms: Number(process.env.CHAT_TIMEOUT_MS ?? 120_000),
});
