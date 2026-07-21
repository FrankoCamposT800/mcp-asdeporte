import type { InscriptionInterface } from '@inscription/domain/entities/inscription.interface';

export const IS_INSCRIBED_SERVICE = Symbol('IsInscribedServiceInterface');

export interface IsInscribedServiceInterface {
  run(userid: string, eventid: string): Promise<InscriptionInterface[]>;
}
