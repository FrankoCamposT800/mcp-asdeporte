import { Inject, Injectable } from '@nestjs/common';
import {
  INSCRIPTION_READER,
  type InscriptionReaderInterface,
} from '@inscription/domain/repositories/inscription-reader.interface';
import type { ListInscriptionsByUserServiceInterface } from '@inscription/domain/services/list-inscriptions-by-user-service.interface';
import type { ListInscriptionsByUserDtoInterface } from '@inscription/domain/dto/list-inscriptions-by-user.dto.interface';
import type { InscriptionRecordsInterface } from '@inscription/domain/entities/inscription-records.interface';

@Injectable()
export class ListInscriptionsByUserService
  implements ListInscriptionsByUserServiceInterface
{
  constructor(
    @Inject(INSCRIPTION_READER)
    private readonly inscriptionReader: InscriptionReaderInterface,
  ) {}

  run(
    params: ListInscriptionsByUserDtoInterface,
  ): Promise<InscriptionRecordsInterface> {
    return this.inscriptionReader.listByUser(params);
  }
}
