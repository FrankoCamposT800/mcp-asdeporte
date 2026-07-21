import type { GetCartDtoInterface } from '../dto/get-cart.dto.interface';
import type { CartInterface } from '../entities/cart.interface';

export const GET_CART_SERVICE = Symbol('GetCartServiceInterface');

export interface GetCartServiceInterface {
  run(params: GetCartDtoInterface): Promise<CartInterface | undefined>;
}
