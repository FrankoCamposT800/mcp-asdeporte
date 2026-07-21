import { Inject, Injectable } from '@nestjs/common';
import {
  INSCRIPTION_READER,
  type InscriptionReaderInterface,
} from '@inscription/domain/repositories/inscription-reader.interface';
import type { NextCompetitionsServiceInterface } from '@inscription/domain/services/next-competitions-service.interface';
import type { NextCompetitionsDtoInterface } from '@inscription/domain/dto/next-competitions.dto.interface';
import type { NextCompetitionRecordsInterface } from '@inscription/domain/entities/next-competition-records.interface';

@Injectable()
export class NextCompetitionsService
  implements NextCompetitionsServiceInterface
{
  constructor(
    @Inject(INSCRIPTION_READER)
    private readonly inscriptionReader: InscriptionReaderInterface,
  ) {}

  run(
    params: NextCompetitionsDtoInterface,
  ): Promise<NextCompetitionRecordsInterface> {
    return this.inscriptionReader.nextCompetitions(params);
  }
}
