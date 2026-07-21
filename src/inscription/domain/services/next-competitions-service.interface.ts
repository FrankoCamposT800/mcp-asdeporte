import type { NextCompetitionRecordsInterface } from '@inscription/domain/entities/next-competition-records.interface';
import type { NextCompetitionsDtoInterface } from '@inscription/domain/dto/next-competitions.dto.interface';

export const NEXT_COMPETITIONS_SERVICE = Symbol(
  'NextCompetitionsServiceInterface',
);

export interface NextCompetitionsServiceInterface {
  run(
    params: NextCompetitionsDtoInterface,
  ): Promise<NextCompetitionRecordsInterface>;
}
