import { Injectable } from '@nestjs/common';
import { Tool } from '@rekog/mcp-nest';
import { z } from 'zod';
import { toToolText } from '@shared/infrastructure/utils/tool-response.util';

/**
 * Health/ping tool — verifies MCP server is up.
 */
@Injectable()
export class PingController {
  @Tool({
    name: 'mcp_ping',
    description: 'Health check. Returns ok if the MCP server is running.',
    parameters: z.object({}),
  })
  ping() {
    return toToolText({ status: 'ok', service: 'mcp-asdeporte' });
  }
}
