import type { InscriptionInterface } from './inscription.interface';

export interface InscriptionRecordsInterface {
  readonly total: number;
  readonly page: number;
  readonly perpage: number;
  readonly totalpages: number;
  readonly records: InscriptionInterface[];
}
