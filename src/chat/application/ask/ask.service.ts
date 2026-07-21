import { Inject, Injectable } from '@nestjs/common';
import type { AskServiceInterface } from '@chat/domain/services/ask-service.interface';
import {
  CHAT_AGENT,
  type ChatAgentInterface,
} from '@chat/domain/services/chat-agent.interface';
import type { AskDtoInterface } from '@chat/domain/dto/ask.dto.interface';
import type { AskResultInterface } from '@chat/domain/entities/ask-result.interface';

@Injectable()
export class AskService implements AskServiceInterface {
  constructor(
    @Inject(CHAT_AGENT)
    private readonly chatAgent: ChatAgentInterface,
  ) {}

  run(params: AskDtoInterface): Promise<AskResultInterface> {
    return this.chatAgent.ask(params);
  }
}
