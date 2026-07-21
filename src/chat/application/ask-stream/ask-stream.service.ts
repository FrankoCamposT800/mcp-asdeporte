import { Inject, Injectable } from '@nestjs/common';
import type { AskStreamServiceInterface } from '@chat/domain/services/ask-stream-service.interface';
import {
  CHAT_AGENT,
  type ChatAgentInterface,
} from '@chat/domain/services/chat-agent.interface';
import type { AskDtoInterface } from '@chat/domain/dto/ask.dto.interface';
import type { ChatStreamEventInterface } from '@chat/domain/entities/chat-stream-event.interface';

@Injectable()
export class AskStreamService implements AskStreamServiceInterface {
  constructor(
    @Inject(CHAT_AGENT)
    private readonly chatAgent: ChatAgentInterface,
  ) {}

  run(
    params: AskDtoInterface,
    signal?: AbortSignal,
  ): AsyncGenerator<ChatStreamEventInterface> {
    return this.chatAgent.askStream(params, signal);
  }
}
