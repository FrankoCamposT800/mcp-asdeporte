import { Inject, Injectable } from '@nestjs/common';
import {
  INSCRIPTION_READER,
  type InscriptionReaderInterface,
} from '@inscription/domain/repositories/inscription-reader.interface';
import type { ListCartsByUserServiceInterface } from '@inscription/domain/services/list-carts-by-user-service.interface';
import type { ListCartsByUserDtoInterface } from '@inscription/domain/dto/list-carts-by-user.dto.interface';
import type { CartRecordsInterface } from '@inscription/domain/entities/cart-records.interface';

@Injectable()
export class ListCartsByUserService implements ListCartsByUserServiceInterface {
  constructor(
    @Inject(INSCRIPTION_READER)
    private readonly inscriptionReader: InscriptionReaderInterface,
  ) {}

  run(params: ListCartsByUserDtoInterface): Promise<CartRecordsInterface> {
    return this.inscriptionReader.listCartsByUser(params);
  }
}
