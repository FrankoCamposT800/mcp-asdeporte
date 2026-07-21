import { Inject, Injectable } from '@nestjs/common';
import {
  INSCRIPTION_READER,
  type InscriptionReaderInterface,
} from '@inscription/domain/repositories/inscription-reader.interface';
import type { GetCartServiceInterface } from '@inscription/domain/services/get-cart-service.interface';
import type { GetCartDtoInterface } from '@inscription/domain/dto/get-cart.dto.interface';
import type { CartInterface } from '@inscription/domain/entities/cart.interface';

@Injectable()
export class GetCartService implements GetCartServiceInterface {
  constructor(
    @Inject(INSCRIPTION_READER)
    private readonly inscriptionReader: InscriptionReaderInterface,
  ) {}

  run(params: GetCartDtoInterface): Promise<CartInterface | undefined> {
    return this.inscriptionReader.getCart(params);
  }
}
