import type { InscriptionInterface } from '@inscription/domain/entities/inscription.interface';
import type { RecoverInscriptionDtoInterface } from '@inscription/domain/dto/recover-inscription.dto.interface';

export const RECOVER_INSCRIPTION_SERVICE = Symbol(
  'RecoverInscriptionServiceInterface',
);

export interface RecoverInscriptionServiceInterface {
  run(
    params: RecoverInscriptionDtoInterface,
  ): Promise<InscriptionInterface | undefined>;
}
