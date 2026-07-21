import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { GraphqlClient } from '@shared/infrastructure/http/graphql.client';
import type { ListInscriptionsByEventDtoInterface } from '@inscription/domain/dto/list-inscriptions-by-event.dto.interface';
import type { ListInscriptionsByUserDtoInterface } from '@inscription/domain/dto/list-inscriptions-by-user.dto.interface';
import type { GetInscriptionDtoInterface } from '@inscription/domain/dto/get-inscription.dto.interface';
import type { SearchInscriptionsDtoInterface } from '@inscription/domain/dto/search-inscriptions.dto.interface';
import type { NextCompetitionsDtoInterface } from '@inscription/domain/dto/next-competitions.dto.interface';
import type { RecoverInscriptionDtoInterface } from '@inscription/domain/dto/recover-inscription.dto.interface';
import type { GetCartDtoInterface } from '@inscription/domain/dto/get-cart.dto.interface';
import type { ListCartsByUserDtoInterface } from '@inscription/domain/dto/list-carts-by-user.dto.interface';
import type { InscriptionInterface } from '@inscription/domain/entities/inscription.interface';
import type { InscriptionRecordsInterface } from '@inscription/domain/entities/inscription-records.interface';
import type { TotalByEventInterface } from '@inscription/domain/entities/total-by-event.interface';
import type { NextCompetitionRecordsInterface } from '@inscription/domain/entities/next-competition-records.interface';
import type { SportsResultInterface } from '@inscription/domain/entities/sports-result.interface';
import type { CartInterface } from '@inscription/domain/entities/cart.interface';
import type { CartRecordsInterface } from '@inscription/domain/entities/cart-records.interface';
import type { GraphqlInscriptionInterface } from '@inscription/domain/entities/graphql-inscription.interface';
import type { GraphqlInscriptionRecordsInterface } from '@inscription/domain/entities/graphql-inscription-records.interface';
import type { GraphqlTotalByEventInterface } from '@inscription/domain/entities/graphql-total-by-event.interface';
import type { GraphqlNextCompetitionRecordsInterface } from '@inscription/domain/entities/graphql-next-competition.interface';
import type { GraphqlSportsResultInterface } from '@inscription/domain/entities/graphql-sports-result.interface';
import type {
  GraphqlCartInterface,
  GraphqlCartRecordsInterface,
} from '@inscription/domain/entities/graphql-cart.interface';
import {
  mapInscription,
  mapInscriptionRecords,
  mapTotalByEvent,
  mapNextCompetitionRecords,
  mapSportsResult,
  mapCart,
  mapCartRecords,
} from '@inscription/infrastructure/mappers/inscription.mapper';
import {
  GET_INSCRIPTION_QUERY,
  LIST_BY_EVENT_QUERY,
  LIST_BY_USER_QUERY,
  IS_INSCRIBED_QUERY,
  FIND_TOTALS_QUERY,
  SEARCH_INSCRIPTIONS_QUERY,
  NEXT_COMPETITIONS_QUERY,
  SPORT_TYPES_BY_USER_QUERY,
  RECOVER_INSCRIPTION_QUERY,
  GET_CART_QUERY,
  LIST_CARTS_BY_USER_QUERY,
} from '@inscription/infrastructure/queries/inscription.queries';
import type { InscriptionReaderInterface } from '@inscription/domain/repositories/inscription-reader.interface';

@Injectable()
export class InscriptionGraphqlRepository implements InscriptionReaderInterface {
  private readonly inscriptionBaseUrl: string;
  private readonly graphqlPath = '/v2/inscription/_/graphql';

  constructor(
    private readonly graphqlClient: GraphqlClient,
    private readonly configService: ConfigService,
  ) {
    this.inscriptionBaseUrl =
      this.configService.get<string>('inscription_base_url') ?? '';
  }

  async get(
    params: GetInscriptionDtoInterface,
  ): Promise<InscriptionInterface | undefined> {
    const data = await this.graphqlClient.request<{
      inscription: GraphqlInscriptionInterface;
    }>({
      baseUrl: this.inscriptionBaseUrl,
      path: this.graphqlPath,
      query: GET_INSCRIPTION_QUERY,
      variables: {
        inscriptionid: params.inscriptionid,
        slug: params.slug,
      },
    });
    return mapInscription(data?.inscription);
  }

  async listByEvent(
    params: ListInscriptionsByEventDtoInterface,
  ): Promise<InscriptionRecordsInterface> {
    const data = await this.graphqlClient.request<{
      inscriptionsByEvent: GraphqlInscriptionRecordsInterface;
    }>({
      baseUrl: this.inscriptionBaseUrl,
      path: this.graphqlPath,
      query: LIST_BY_EVENT_QUERY,
      variables: {
        eventid: params.eventid,
        page: params.page ?? 1,
        perpage: params.perpage ?? 10,
        status: params.status,
        userid: params.userid,
        filter: params.filter,
      },
    });
    return mapInscriptionRecords(data?.inscriptionsByEvent ?? {});
  }

  async listByUser(
    params: ListInscriptionsByUserDtoInterface,
  ): Promise<InscriptionRecordsInterface> {
    const data = await this.graphqlClient.request<{
      inscriptionsByUser: GraphqlInscriptionRecordsInterface;
    }>({
      baseUrl: this.inscriptionBaseUrl,
      path: this.graphqlPath,
      query: LIST_BY_USER_QUERY,
      variables: {
        userid: params.userid,
        page: params.page ?? 1,
        perpage: params.perpage ?? 10,
        status: params.status,
        from: params.from,
        to: params.to,
        eventname: params.eventname,
      },
    });
    return mapInscriptionRecords(data?.inscriptionsByUser ?? {});
  }

  async search(
    params: SearchInscriptionsDtoInterface,
  ): Promise<InscriptionRecordsInterface> {
    const data = await this.graphqlClient.request<{
      searcher: GraphqlInscriptionRecordsInterface;
    }>({
      baseUrl: this.inscriptionBaseUrl,
      path: this.graphqlPath,
      query: SEARCH_INSCRIPTIONS_QUERY,
      variables: {
        filter: params.filter,
        eventid: params.eventid,
        page: params.page ?? 1,
        perpage: params.perpage ?? 10,
      },
    });
    return mapInscriptionRecords(data?.searcher ?? {});
  }

  async nextCompetitions(
    params: NextCompetitionsDtoInterface,
  ): Promise<NextCompetitionRecordsInterface> {
    const data = await this.graphqlClient.request<{
      nextCompetition: GraphqlNextCompetitionRecordsInterface;
    }>({
      baseUrl: this.inscriptionBaseUrl,
      path: this.graphqlPath,
      query: NEXT_COMPETITIONS_QUERY,
      variables: {
        userid: params.userid,
        page: params.page ?? 1,
        perpage: params.perpage ?? 10,
      },
    });
    return mapNextCompetitionRecords(data?.nextCompetition ?? {});
  }

  async sportTypesByUser(userid: string): Promise<SportsResultInterface> {
    const data = await this.graphqlClient.request<{
      getSportTypesByUser: GraphqlSportsResultInterface;
    }>({
      baseUrl: this.inscriptionBaseUrl,
      path: this.graphqlPath,
      query: SPORT_TYPES_BY_USER_QUERY,
      variables: { userid },
    });
    return mapSportsResult(data?.getSportTypesByUser);
  }

  async recover(
    params: RecoverInscriptionDtoInterface,
  ): Promise<InscriptionInterface | undefined> {
    const data = await this.graphqlClient.request<{
      recoveryInscription: GraphqlInscriptionInterface;
    }>({
      baseUrl: this.inscriptionBaseUrl,
      path: this.graphqlPath,
      query: RECOVER_INSCRIPTION_QUERY,
      variables: {
        full_name: params.full_name,
        birthdate: params.birthdate,
        eventid: params.eventid,
      },
    });
    return mapInscription(data?.recoveryInscription);
  }

  async getCart(
    params: GetCartDtoInterface,
  ): Promise<CartInterface | undefined> {
    const data = await this.graphqlClient.request<{
      cart: GraphqlCartInterface;
    }>({
      baseUrl: this.inscriptionBaseUrl,
      path: this.graphqlPath,
      query: GET_CART_QUERY,
      variables: { cartid: params.cartid },
    });
    return mapCart(data?.cart);
  }

  async listCartsByUser(
    params: ListCartsByUserDtoInterface,
  ): Promise<CartRecordsInterface> {
    const data = await this.graphqlClient.request<{
      cartsByUser: GraphqlCartRecordsInterface;
    }>({
      baseUrl: this.inscriptionBaseUrl,
      path: this.graphqlPath,
      query: LIST_CARTS_BY_USER_QUERY,
      variables: {
        userid: params.userid,
        page: params.page ?? 1,
        perpage: params.perpage ?? 10,
      },
    });
    return mapCartRecords(data?.cartsByUser ?? {});
  }

  async isInscribed(
    userid: string,
    eventid: string,
  ): Promise<InscriptionInterface[]> {
    const data = await this.graphqlClient.request<{
      isInscribed: GraphqlInscriptionInterface[];
    }>({
      baseUrl: this.inscriptionBaseUrl,
      path: this.graphqlPath,
      query: IS_INSCRIBED_QUERY,
      variables: { userid, eventid },
    });
    return (data?.isInscribed ?? [])
      .map((r) => mapInscription(r))
      .filter((e): e is InscriptionInterface => e !== undefined);
  }

  async findTotalsByEvents(
    eventids: string[],
  ): Promise<TotalByEventInterface[]> {
    const data = await this.graphqlClient.request<{
      findTotalByEvents: GraphqlTotalByEventInterface[];
    }>({
      baseUrl: this.inscriptionBaseUrl,
      path: this.graphqlPath,
      query: FIND_TOTALS_QUERY,
      variables: { eventids },
    });
    return (data?.findTotalByEvents ?? []).map(mapTotalByEvent);
  }
}
