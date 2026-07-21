import type { ListInscriptionsByUserDtoInterface } from '@inscription/domain/dto/list-inscriptions-by-user.dto.interface';
import type { InscriptionRecordsInterface } from '@inscription/domain/entities/inscription-records.interface';

export const LIST_INSCRIPTIONS_BY_USER_SERVICE = Symbol(
  'ListInscriptionsByUserServiceInterface',
);

export interface ListInscriptionsByUserServiceInterface {
  run(
    params: ListInscriptionsByUserDtoInterface,
  ): Promise<InscriptionRecordsInterface>;
}
