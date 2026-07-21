import { Inject, Injectable } from '@nestjs/common';
import {
  INSCRIPTION_READER,
  type InscriptionReaderInterface,
} from '@inscription/domain/repositories/inscription-reader.interface';
import type { SportTypesByUserServiceInterface } from '@inscription/domain/services/sport-types-by-user-service.interface';
import type { SportsResultInterface } from '@inscription/domain/entities/sports-result.interface';

@Injectable()
export class SportTypesByUserService
  implements SportTypesByUserServiceInterface
{
  constructor(
    @Inject(INSCRIPTION_READER)
    private readonly inscriptionReader: InscriptionReaderInterface,
  ) {}

  run(userid: string): Promise<SportsResultInterface> {
    return this.inscriptionReader.sportTypesByUser(userid);
  }
}
