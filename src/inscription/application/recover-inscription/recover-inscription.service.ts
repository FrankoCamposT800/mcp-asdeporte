import { Inject, Injectable } from '@nestjs/common';
import {
  INSCRIPTION_READER,
  type InscriptionReaderInterface,
} from '@inscription/domain/repositories/inscription-reader.interface';
import type { RecoverInscriptionServiceInterface } from '@inscription/domain/services/recover-inscription-service.interface';
import type { RecoverInscriptionDtoInterface } from '@inscription/domain/dto/recover-inscription.dto.interface';
import type { InscriptionInterface } from '@inscription/domain/entities/inscription.interface';

@Injectable()
export class RecoverInscriptionService
  implements RecoverInscriptionServiceInterface
{
  constructor(
    @Inject(INSCRIPTION_READER)
    private readonly inscriptionReader: InscriptionReaderInterface,
  ) {}

  run(
    params: RecoverInscriptionDtoInterface,
  ): Promise<InscriptionInterface | undefined> {
    return this.inscriptionReader.recover(params);
  }
}
