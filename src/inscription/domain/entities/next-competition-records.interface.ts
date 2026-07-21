import type { NextCompetitionInterface } from './next-competition.interface';

export interface NextCompetitionRecordsInterface {
  readonly total: number;
  readonly page: number;
  readonly perpage: number;
  readonly totalpages: number;
  readonly records: NextCompetitionInterface[];
}
