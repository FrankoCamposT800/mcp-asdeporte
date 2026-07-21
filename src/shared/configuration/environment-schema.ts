import * as Joi from 'joi';

export const environmentSchema = Joi.object({
  NODE_ENV: Joi.string()
    .valid('development', 'test', 'production', 'provision')
    .default('development'),
  PORT: Joi.number().default(3100),
  EVENT_BASE_URL: Joi.string().uri().allow('').optional(),
  INSCRIPTION_BASE_URL: Joi.string().uri().allow('').optional(),
  MCP_APIKEY: Joi.string().required(),
  MCP_INBOUND_APIKEY: Joi.string().required(),
  UPSTREAM_TIMEOUT_MS: Joi.number().integer().min(1000).default(10_000),
  RATE_LIMIT_TTL_MS: Joi.number().integer().min(1000).default(60_000),
  RATE_LIMIT_LIMIT: Joi.number().integer().min(1).default(60),
  CURSOR_API_KEY: Joi.string().allow('').optional(),
  CURSOR_MODEL: Joi.string().default('composer-2.5'),
  MCP_PUBLIC_URL: Joi.string().uri().optional(),
  CHAT_TIMEOUT_MS: Joi.number().integer().min(5_000).default(120_000),
});
