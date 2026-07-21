import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { isValidMcpApiKey } from '@shared/infrastructure/utils/mcp-api-key.util';

/**
 * Validates chatbot → MCP auth via header x-api-key (MCP_INBOUND_APIKEY).
 * Registered as guard on McpModule.forRoot({ guards: [McpAuthGuard] }).
 */
@Injectable()
export class McpAuthGuard implements CanActivate {
  private readonly inboundApiKey: string | undefined;

  constructor(private readonly configService: ConfigService) {
    this.inboundApiKey = this.configService.get<string>('mcp_inbound_api_key');
  }

  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest();
    if (isValidMcpApiKey(req?.headers?.['x-api-key'], this.inboundApiKey)) {
      return true;
    }
    throw new UnauthorizedException('Invalid or missing x-api-key');
  }
}
