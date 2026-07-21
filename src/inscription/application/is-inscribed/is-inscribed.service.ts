import { Inject, Injectable } from '@nestjs/common';
import {
  INSCRIPTION_READER,
  type InscriptionReaderInterface,
} from '@inscription/domain/repositories/inscription-reader.interface';
import type { InscriptionInterface } from '@inscription/domain/entities/inscription.interface';
import type { IsInscribedServiceInterface } from '@inscription/domain/services/is-inscribed-service.interface';

@Injectable()
export class IsInscribedService implements IsInscribedServiceInterface {
  constructor(
    @Inject(INSCRIPTION_READER)
    private readonly inscriptionReader: InscriptionReaderInterface,
  ) {}

  run(userid: string, eventid: string): Promise<InscriptionInterface[]> {
    return this.inscriptionReader.isInscribed(userid, eventid);
  }
}
