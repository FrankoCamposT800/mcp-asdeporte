import {
  MiddlewareConsumer,
  Module,
  NestModule,
  RequestMethod,
} from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { LoggerModule } from 'nestjs-pino';
import { McpModule, McpTransportType } from '@rekog/mcp-nest';
import { configuration } from '@shared/configuration/configuration';
import { environmentSchema } from '@shared/configuration/environment-schema';
import { SharedModule } from '@shared/shared.module';
import { McpAuthGuard } from '@shared/infrastructure/guards/mcp-auth.guard';
import {
  CORRELATION_ID_HEADER,
  CorrelationIdMiddleware,
} from '@shared/infrastructure/middleware/correlation-id.middleware';
import { EventModule } from '@event/event.module';
import { InscriptionModule } from '@inscription/inscription.module';
import { ChatModule } from '@chat/chat.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
      validationSchema: environmentSchema,
      envFilePath: [`.env.${process.env.NODE_ENV ?? 'development'}`, '.env'],
    }),
    LoggerModule.forRoot({
      pinoHttp: {
        transport:
          process.env.NODE_ENV === 'development'
            ? {
                target: 'pino-pretty',
                options: {
                  colorize: true,
                  translateTime: 'dd/mm/yyyy, h:MM:ss TT',
                  hideObject: true,
                  messageFormat: `[{context}] - {req.url} - {msg}`,
                },
              }
            : undefined,
        autoLogging: true,
        customProps: (req) => ({
          correlationId: req.headers[CORRELATION_ID_HEADER],
        }),
      },
    }),
    ThrottlerModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => [
        {
          ttl: config.get<number>('rate_limit_ttl_ms') ?? 60_000,
          limit: config.get<number>('rate_limit_limit') ?? 60,
        },
      ],
    }),
    McpModule.forRoot({
      name: 'mcp-asdeporte',
      version: '1.0.0',
      transport: McpTransportType.STREAMABLE_HTTP,
      mcpEndpoint: 'mcp',
      streamableHttp: {
        statelessMode: true,
        enableJsonResponse: true,
      },
      guards: [McpAuthGuard, ThrottlerGuard],
    }),
    SharedModule,
    EventModule,
    InscriptionModule,
    ChatModule,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer): void {
    consumer
      .apply(CorrelationIdMiddleware)
      .forRoutes({ path: '*', method: RequestMethod.ALL });
  }
}
