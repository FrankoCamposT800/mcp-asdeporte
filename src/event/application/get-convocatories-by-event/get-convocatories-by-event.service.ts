import { Inject, Injectable } from '@nestjs/common';
import {
  EVENT_READER,
  type EventReaderInterface,
} from '@event/domain/repositories/event-reader.interface';
import type { GetConvocatoriesByEventServiceInterface } from '@event/domain/services/get-convocatories-by-event-service.interface';
import type { ConvocatoryInterface } from '@event/domain/entities/convocatory.interface';

@Injectable()
export class GetConvocatoriesByEventService
  implements GetConvocatoriesByEventServiceInterface
{
  constructor(
    @Inject(EVENT_READER)
    private readonly eventReader: EventReaderInterface,
  ) {}

  run(eventOrUri: string, lang?: string): Promise<ConvocatoryInterface[]> {
    return this.eventReader.getConvocatoriesByEvent(eventOrUri, lang);
  }
}
