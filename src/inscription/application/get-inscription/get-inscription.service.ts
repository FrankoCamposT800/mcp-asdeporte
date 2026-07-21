import { Inject, Injectable } from '@nestjs/common';
import {
  INSCRIPTION_READER,
  type InscriptionReaderInterface,
} from '@inscription/domain/repositories/inscription-reader.interface';
import type { GetInscriptionServiceInterface } from '@inscription/domain/services/get-inscription-service.interface';
import type { GetInscriptionDtoInterface } from '@inscription/domain/dto/get-inscription.dto.interface';
import type { InscriptionInterface } from '@inscription/domain/entities/inscription.interface';

@Injectable()
export class GetInscriptionService implements GetInscriptionServiceInterface {
  constructor(
    @Inject(INSCRIPTION_READER)
    private readonly inscriptionReader: InscriptionReaderInterface,
  ) {}

  run(
    params: GetInscriptionDtoInterface,
  ): Promise<InscriptionInterface | undefined> {
    return this.inscriptionReader.get(params);
  }
}
