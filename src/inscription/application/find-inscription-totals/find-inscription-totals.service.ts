import { Inject, Injectable } from '@nestjs/common';
import {
  INSCRIPTION_READER,
  type InscriptionReaderInterface,
} from '@inscription/domain/repositories/inscription-reader.interface';
import type { TotalByEventInterface } from '@inscription/domain/entities/total-by-event.interface';
import type { FindInscriptionTotalsServiceInterface } from '@inscription/domain/services/find-inscription-totals-service.interface';

@Injectable()
export class FindInscriptionTotalsService
  implements FindInscriptionTotalsServiceInterface
{
  constructor(
    @Inject(INSCRIPTION_READER)
    private readonly inscriptionReader: InscriptionReaderInterface,
  ) {}

  run(eventids: string[]): Promise<TotalByEventInterface[]> {
    return this.inscriptionReader.findTotalsByEvents(eventids);
  }
}
