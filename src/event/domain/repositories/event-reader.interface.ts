import type { EventInterface } from '@event/domain/entities/event.interface';
import type { PageMetaEventInterface } from '@event/domain/entities/page-meta-event.interface';
import type { DistanceInterface } from '@event/domain/entities/distance.interface';
import type { ConvocatoryInterface } from '@event/domain/entities/convocatory.interface';
import type { EventSearchResultInterface } from '@event/domain/entities/event-search-result.interface';
import type { SearchEventsDtoInterface } from '@event/domain/dto/search-events.dto.interface';
import type { ListEventsDtoInterface } from '@event/domain/dto/list-events.dto.interface';

export const EVENT_READER = Symbol('EventReaderInterface');

export interface EventReaderInterface {
  search(params: SearchEventsDtoInterface): Promise<EventSearchResultInterface>;
  getById(id: string): Promise<EventInterface | undefined>;
  list(params: ListEventsDtoInterface): Promise<PageMetaEventInterface>;
  getDistancesByEvent(event: string): Promise<DistanceInterface[]>;
  getConvocatoriesByEvent(
    eventOrUri: string,
    lang?: string,
  ): Promise<ConvocatoryInterface[]>;
}
