import { Inject, Injectable } from '@nestjs/common';
import {
  EVENT_READER,
  type EventReaderInterface,
} from '@event/domain/repositories/event-reader.interface';
import type { GetEventServiceInterface } from '@event/domain/services/get-event-service.interface';
import type { EventInterface } from '@event/domain/entities/event.interface';

@Injectable()
export class GetEventService implements GetEventServiceInterface {
  constructor(
    @Inject(EVENT_READER)
    private readonly eventReader: EventReaderInterface,
  ) {}

  run(id: string): Promise<EventInterface | undefined> {
    return this.eventReader.getById(id);
  }
}
