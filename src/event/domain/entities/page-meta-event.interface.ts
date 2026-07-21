import type { EventInterface } from '@event/domain/entities/event.interface';

export interface PageMetaEventInterface {
  readonly total: number;
  readonly page: number;
  readonly perpage: number;
  readonly totalpages: number;
  readonly records: EventInterface[];
}
