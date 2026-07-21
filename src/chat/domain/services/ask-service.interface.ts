import type { AskDtoInterface } from '../dto/ask.dto.interface';
import type { AskResultInterface } from '../entities/ask-result.interface';

export const ASK_SERVICE = Symbol('AskServiceInterface');

export interface AskServiceInterface {
  run(params: AskDtoInterface): Promise<AskResultInterface>;
}
