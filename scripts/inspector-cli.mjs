#!/usr/bin/env node
/**
 * Thin wrapper around MCP Inspector CLI for mcp-asdeporte (Streamable HTTP).
 * Reads MCP_INBOUND_APIKEY / PORT from .env and forwards --header x-api-key.
 *
 * Usage:
 *   node scripts/inspector-cli.mjs tools/list
 *   node scripts/inspector-cli.mjs tools/call mcp_ping
 *   node scripts/inspector-cli.mjs tools/call event_get --tool-arg id=<uuid>
 */
import { spawn } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

function loadDotEnv() {
  const envPath = resolve(process.cwd(), '.env');
  if (!existsSync(envPath)) return {};

  const out = {};
  for (const raw of readFileSync(envPath, 'utf8').split('\n')) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    let value = line.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    out[key] = value;
  }
  return out;
}

const fileEnv = loadDotEnv();
const apiKey =
  process.env.MCP_INBOUND_APIKEY || fileEnv.MCP_INBOUND_APIKEY || '';
const port = process.env.PORT || fileEnv.PORT || '3100';
const baseUrl =
  process.env.MCP_INSPECTOR_URL ||
  fileEnv.MCP_INSPECTOR_URL ||
  `http://localhost:${port}/mcp`;

if (!apiKey) {
  console.error(
    'Missing MCP_INBOUND_APIKEY. Set it in .env or the environment.',
  );
  process.exit(1);
}

const argv = process.argv.slice(2);
if (argv.length === 0) {
  console.error(`Usage:
  node scripts/inspector-cli.mjs tools/list
  node scripts/inspector-cli.mjs tools/call mcp_ping
  node scripts/inspector-cli.mjs tools/call event_get --tool-arg id=<uuid>`);
  process.exit(1);
}

const method = argv[0];
const rest = argv.slice(1);

const args = [
  '--yes',
  '@modelcontextprotocol/inspector',
  '--cli',
  baseUrl,
  '--transport',
  'http',
  '--header',
  `x-api-key: ${apiKey}`,
  '--method',
  method,
];

if (method === 'tools/call') {
  const toolName = rest[0];
  if (!toolName) {
    console.error('tools/call requires a tool name, e.g. mcp_ping');
    process.exit(1);
  }
  args.push('--tool-name', toolName, ...rest.slice(1));
} else {
  args.push(...rest);
}

const child = spawn('npx', args, {
  stdio: 'inherit',
  env: process.env,
  shell: process.platform === 'win32',
});

child.on('exit', (code) => process.exit(code ?? 1));
