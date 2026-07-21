import type { AskDtoInterface } from '../dto/ask.dto.interface';
import type { AskResultInterface } from '../entities/ask-result.interface';
import type { ChatStreamEventInterface } from '../entities/chat-stream-event.interface';

export const CHAT_AGENT = Symbol('ChatAgentInterface');

/**
 * Port: Cursor agent that answers using mcp-asdeporte tools only.
 */
export interface ChatAgentInterface {
  ask(params: AskDtoInterface): Promise<AskResultInterface>;
  askStream(
    params: AskDtoInterface,
    signal?: AbortSignal,
  ): AsyncGenerator<ChatStreamEventInterface>;
}
