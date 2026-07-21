import type { AskDtoInterface } from '../dto/ask.dto.interface';
import type { ChatStreamEventInterface } from '../entities/chat-stream-event.interface';

export const ASK_STREAM_SERVICE = Symbol('AskStreamServiceInterface');

export interface AskStreamServiceInterface {
  run(
    params: AskDtoInterface,
    signal?: AbortSignal,
  ): AsyncGenerator<ChatStreamEventInterface>;
}
