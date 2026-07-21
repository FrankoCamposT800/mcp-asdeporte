import { Module } from '@nestjs/common';
import { McpModule } from '@rekog/mcp-nest';
import { GraphqlClient } from '@shared/infrastructure/http/graphql.client';
import { TypesenseClient } from '@shared/infrastructure/http/typesense.client';
import { McpAuthGuard } from '@shared/infrastructure/guards/mcp-auth.guard';
import { PingController } from '@shared/controllers/ping.controller';

@Module({
  imports: [McpModule.forFeature([PingController], 'mcp-asdeporte')],
  providers: [GraphqlClient, TypesenseClient, McpAuthGuard, PingController],
  exports: [GraphqlClient, TypesenseClient, McpAuthGuard],
})
export class SharedModule {}
