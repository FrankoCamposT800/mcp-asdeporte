import type { SearchEventsDtoInterface } from '@event/domain/dto/search-events.dto.interface';
import type { EventSearchResultInterface } from '@event/domain/entities/event-search-result.interface';

export const SEARCH_EVENTS_SERVICE = Symbol('SearchEventsServiceInterface');

export interface SearchEventsServiceInterface {
  run(params: SearchEventsDtoInterface): Promise<EventSearchResultInterface>;
}
