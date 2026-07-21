import type { InscriptionInterface } from '../entities/inscription.interface';
import type { InscriptionRecordsInterface } from '../entities/inscription-records.interface';
import type { TotalByEventInterface } from '../entities/total-by-event.interface';
import type { NextCompetitionRecordsInterface } from '../entities/next-competition-records.interface';
import type { SportsResultInterface } from '../entities/sports-result.interface';
import type { CartInterface } from '../entities/cart.interface';
import type { CartRecordsInterface } from '../entities/cart-records.interface';
import type { ListInscriptionsByEventDtoInterface } from '../dto/list-inscriptions-by-event.dto.interface';
import type { ListInscriptionsByUserDtoInterface } from '../dto/list-inscriptions-by-user.dto.interface';
import type { GetInscriptionDtoInterface } from '../dto/get-inscription.dto.interface';
import type { SearchInscriptionsDtoInterface } from '../dto/search-inscriptions.dto.interface';
import type { NextCompetitionsDtoInterface } from '../dto/next-competitions.dto.interface';
import type { RecoverInscriptionDtoInterface } from '../dto/recover-inscription.dto.interface';
import type { GetCartDtoInterface } from '../dto/get-cart.dto.interface';
import type { ListCartsByUserDtoInterface } from '../dto/list-carts-by-user.dto.interface';

export const INSCRIPTION_READER = Symbol('InscriptionReaderInterface');

export interface InscriptionReaderInterface {
  get(params: GetInscriptionDtoInterface): Promise<InscriptionInterface | undefined>;
  listByEvent(
    params: ListInscriptionsByEventDtoInterface,
  ): Promise<InscriptionRecordsInterface>;
  listByUser(
    params: ListInscriptionsByUserDtoInterface,
  ): Promise<InscriptionRecordsInterface>;
  search(
    params: SearchInscriptionsDtoInterface,
  ): Promise<InscriptionRecordsInterface>;
  nextCompetitions(
    params: NextCompetitionsDtoInterface,
  ): Promise<NextCompetitionRecordsInterface>;
  sportTypesByUser(userid: string): Promise<SportsResultInterface>;
  recover(
    params: RecoverInscriptionDtoInterface,
  ): Promise<InscriptionInterface | undefined>;
  getCart(params: GetCartDtoInterface): Promise<CartInterface | undefined>;
  listCartsByUser(
    params: ListCartsByUserDtoInterface,
  ): Promise<CartRecordsInterface>;
  isInscribed(
    userid: string,
    eventid: string,
  ): Promise<InscriptionInterface[]>;
  findTotalsByEvents(eventids: string[]): Promise<TotalByEventInterface[]>;
}
