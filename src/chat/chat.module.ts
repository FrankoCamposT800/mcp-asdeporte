import { Module } from '@nestjs/common';
import { SharedModule } from '@shared/shared.module';
import { ASK_SERVICE } from '@chat/domain/services/ask-service.interface';
import { ASK_STREAM_SERVICE } from '@chat/domain/services/ask-stream-service.interface';
import { CHAT_AGENT } from '@chat/domain/services/chat-agent.interface';
import { AskService } from '@chat/application/ask/ask.service';
import { AskStreamService } from '@chat/application/ask-stream/ask-stream.service';
import { AskController } from '@chat/controllers/ask/ask.controller';
import { CursorAgentAdapter } from '@chat/infrastructure/cursor/cursor-agent.adapter';

@Module({
  imports: [SharedModule],
  controllers: [AskController],
  providers: [
    { provide: CHAT_AGENT, useClass: CursorAgentAdapter },
    { provide: ASK_SERVICE, useClass: AskService },
    { provide: ASK_STREAM_SERVICE, useClass: AskStreamService },
  ],
  exports: [CHAT_AGENT],
})
export class ChatModule {}
