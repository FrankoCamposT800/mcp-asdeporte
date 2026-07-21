import type { TotalByEventInterface } from '@inscription/domain/entities/total-by-event.interface';

export const FIND_INSCRIPTION_TOTALS_SERVICE = Symbol(
  'FindInscriptionTotalsServiceInterface',
);

export interface FindInscriptionTotalsServiceInterface {
  run(eventids: string[]): Promise<TotalByEventInterface[]>;
}
