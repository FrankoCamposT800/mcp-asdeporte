import type { ListCartsByUserDtoInterface } from '../dto/list-carts-by-user.dto.interface';
import type { CartRecordsInterface } from '../entities/cart-records.interface';

export const LIST_CARTS_BY_USER_SERVICE = Symbol(
  'ListCartsByUserServiceInterface',
);

export interface ListCartsByUserServiceInterface {
  run(params: ListCartsByUserDtoInterface): Promise<CartRecordsInterface>;
}
