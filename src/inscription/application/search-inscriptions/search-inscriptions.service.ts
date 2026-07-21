import { Inject, Injectable } from '@nestjs/common';
import {
  INSCRIPTION_READER,
  type InscriptionReaderInterface,
} from '@inscription/domain/repositories/inscription-reader.interface';
import type { SearchInscriptionsServiceInterface } from '@inscription/domain/services/search-inscriptions-service.interface';
import type { SearchInscriptionsDtoInterface } from '@inscription/domain/dto/search-inscriptions.dto.interface';
import type { InscriptionRecordsInterface } from '@inscription/domain/entities/inscription-records.interface';

@Injectable()
export class SearchInscriptionsService
  implements SearchInscriptionsServiceInterface
{
  constructor(
    @Inject(INSCRIPTION_READER)
    private readonly inscriptionReader: InscriptionReaderInterface,
  ) {}

  run(
    params: SearchInscriptionsDtoInterface,
  ): Promise<InscriptionRecordsInterface> {
    return this.inscriptionReader.search(params);
  }
}
