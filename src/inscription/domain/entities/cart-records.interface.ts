import type { CartInterface } from './cart.interface';

export interface CartRecordsInterface {
  readonly total: number;
  readonly page: number;
  readonly perpage: number;
  readonly totalpages: number;
  readonly records: CartInterface[];
}
