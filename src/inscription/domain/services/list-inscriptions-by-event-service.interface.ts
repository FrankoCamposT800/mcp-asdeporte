import type { ListInscriptionsByEventDtoInterface } from '@inscription/domain/dto/list-inscriptions-by-event.dto.interface';
import type { InscriptionRecordsInterface } from '@inscription/domain/entities/inscription-records.interface';

export const LIST_INSCRIPTIONS_BY_EVENT_SERVICE = Symbol(
  'ListInscriptionsByEventServiceInterface',
);

export interface ListInscriptionsByEventServiceInterface {
  run(
    params: ListInscriptionsByEventDtoInterface,
  ): Promise<InscriptionRecordsInterface>;
}
