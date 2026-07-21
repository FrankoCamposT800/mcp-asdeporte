import { Inject, Injectable } from '@nestjs/common';
import {
  EVENT_READER,
  type EventReaderInterface,
} from '@event/domain/repositories/event-reader.interface';
import type { GetDistancesByEventServiceInterface } from '@event/domain/services/get-distances-by-event-service.interface';
import type { DistanceInterface } from '@event/domain/entities/distance.interface';

@Injectable()
export class GetDistancesByEventService
  implements GetDistancesByEventServiceInterface
{
  constructor(
    @Inject(EVENT_READER)
    private readonly eventReader: EventReaderInterface,
  ) {}

  run(event: string): Promise<DistanceInterface[]> {
    return this.eventReader.getDistancesByEvent(event);
  }
}
