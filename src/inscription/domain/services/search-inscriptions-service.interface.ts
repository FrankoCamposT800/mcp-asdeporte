import type { InscriptionRecordsInterface } from '@inscription/domain/entities/inscription-records.interface';
import type { SearchInscriptionsDtoInterface } from '@inscription/domain/dto/search-inscriptions.dto.interface';

export const SEARCH_INSCRIPTIONS_SERVICE = Symbol(
  'SearchInscriptionsServiceInterface',
);

export interface SearchInscriptionsServiceInterface {
  run(
    params: SearchInscriptionsDtoInterface,
  ): Promise<InscriptionRecordsInterface>;
}
