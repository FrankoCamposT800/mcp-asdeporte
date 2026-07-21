import { Inject, Injectable } from '@nestjs/common';
import {
  EVENT_READER,
  type EventReaderInterface,
} from '@event/domain/repositories/event-reader.interface';
import type { SearchEventsServiceInterface } from '@event/domain/services/search-events-service.interface';
import type { SearchEventsDtoInterface } from '@event/domain/dto/search-events.dto.interface';
import type { EventSearchResultInterface } from '@event/domain/entities/event-search-result.interface';

@Injectable()
export class SearchEventsService implements SearchEventsServiceInterface {
  constructor(
    @Inject(EVENT_READER)
    private readonly eventReader: EventReaderInterface,
  ) {}

  run(params: SearchEventsDtoInterface): Promise<EventSearchResultInterface> {
    return this.eventReader.search(params);
  }
}
