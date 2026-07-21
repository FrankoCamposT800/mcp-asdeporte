import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { Logger } from 'nestjs-pino';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });
  const config = app.get(ConfigService);
  const port = config.get<number>('port') ?? 3100;

  app.useLogger(app.get(Logger));

  await app.listen(port);
  const logger = app.get(Logger);
  logger.log(`mcp-asdeporte listening on :${port} (POST /mcp, POST /chat/ask)`);
}

void bootstrap();
