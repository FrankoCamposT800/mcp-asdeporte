import type { ListEventsDtoInterface } from '@event/domain/dto/list-events.dto.interface';
import type { PageMetaEventInterface } from '@event/domain/entities/page-meta-event.interface';

export const LIST_EVENTS_SERVICE = Symbol('ListEventsServiceInterface');

export interface ListEventsServiceInterface {
  run(params: ListEventsDtoInterface): Promise<PageMetaEventInterface>;
}
