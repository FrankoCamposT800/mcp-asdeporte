import { Inject, Injectable } from '@nestjs/common';
import {
  INSCRIPTION_READER,
  type InscriptionReaderInterface,
} from '@inscription/domain/repositories/inscription-reader.interface';
import type { ListInscriptionsByEventServiceInterface } from '@inscription/domain/services/list-inscriptions-by-event-service.interface';
import type { ListInscriptionsByEventDtoInterface } from '@inscription/domain/dto/list-inscriptions-by-event.dto.interface';
import type { InscriptionRecordsInterface } from '@inscription/domain/entities/inscription-records.interface';

@Injectable()
export class ListInscriptionsByEventService
  implements ListInscriptionsByEventServiceInterface
{
  constructor(
    @Inject(INSCRIPTION_READER)
    private readonly inscriptionReader: InscriptionReaderInterface,
  ) {}

  run(
    params: ListInscriptionsByEventDtoInterface,
  ): Promise<InscriptionRecordsInterface> {
    return this.inscriptionReader.listByEvent(params);
  }
}
