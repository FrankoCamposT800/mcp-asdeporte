import { Inject, Injectable } from '@nestjs/common';
import {
  EVENT_READER,
  type EventReaderInterface,
} from '@event/domain/repositories/event-reader.interface';
import type { ListEventsServiceInterface } from '@event/domain/services/list-events-service.interface';
import type { ListEventsDtoInterface } from '@event/domain/dto/list-events.dto.interface';
import type { PageMetaEventInterface } from '@event/domain/entities/page-meta-event.interface';

@Injectable()
export class ListEventsService implements ListEventsServiceInterface {
  constructor(
    @Inject(EVENT_READER)
    private readonly eventReader: EventReaderInterface,
  ) {}

  run(params: ListEventsDtoInterface): Promise<PageMetaEventInterface> {
    return this.eventReader.list(params);
  }
}
