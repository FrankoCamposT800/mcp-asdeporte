import type { InscriptionInterface } from '@inscription/domain/entities/inscription.interface';
import type { GetInscriptionDtoInterface } from '@inscription/domain/dto/get-inscription.dto.interface';

export const GET_INSCRIPTION_SERVICE = Symbol('GetInscriptionServiceInterface');

export interface GetInscriptionServiceInterface {
  run(params: GetInscriptionDtoInterface): Promise<InscriptionInterface | undefined>;
}
