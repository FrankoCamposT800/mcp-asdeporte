export type ChatStreamEventType = 'token' | 'done' | 'error';

export interface ChatStreamEventInterface {
  readonly type: ChatStreamEventType;
  readonly data: string;
}
