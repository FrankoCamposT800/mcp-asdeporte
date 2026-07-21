import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  mapEvent,
  mapPageMetaEvent,
  mapDistance,
  mapConvocatory,
  mapEventSearchResult,
} from '@event/infrastructure/mappers/event.mapper';
import {
  GET_EVENT_QUERY,
  LIST_EVENTS_QUERY,
  DISTANCES_BY_EVENT_QUERY,
  CONVOCATORIES_BY_EVENT_QUERY,
} from '@event/infrastructure/queries/event.queries';
import { GraphqlClient } from '@shared/infrastructure/http/graphql.client';
import { TypesenseClient } from '@shared/infrastructure/http/typesense.client';
import type { SearchEventsDtoInterface } from '@event/domain/dto/search-events.dto.interface';
import type { ListEventsDtoInterface } from '@event/domain/dto/list-events.dto.interface';
import type { EventInterface } from '@event/domain/entities/event.interface';
import type { PageMetaEventInterface } from '@event/domain/entities/page-meta-event.interface';
import type { DistanceInterface } from '@event/domain/entities/distance.interface';
import type { ConvocatoryInterface } from '@event/domain/entities/convocatory.interface';
import type { EventSearchResultInterface } from '@event/domain/entities/event-search-result.interface';
import type { TypesenseSearchRawInterface } from '@event/domain/entities/typesense-search-raw.interface';
import type { EventReaderInterface } from '@event/domain/repositories/event-reader.interface';

@Injectable()
export class EventGraphqlRepository implements EventReaderInterface {
  private readonly eventBaseUrl: string;
  private readonly graphqlPath = '/v2/event/_/graphql';

  constructor(
    private readonly graphqlClient: GraphqlClient,
    private readonly typesenseClient: TypesenseClient,
    private readonly configService: ConfigService,
  ) {
    this.eventBaseUrl = this.configService.get<string>('event_base_url') ?? '';
  }

  async search(
    params: SearchEventsDtoInterface,
  ): Promise<EventSearchResultInterface> {
    const raw = (await this.typesenseClient.search(
      params,
    )) as TypesenseSearchRawInterface;
    return mapEventSearchResult(raw ?? {});
  }

  async getById(id: string): Promise<EventInterface | undefined> {
    const data = await this.graphqlClient.request<{ event: EventInterface }>({
      baseUrl: this.eventBaseUrl,
      path: this.graphqlPath,
      query: GET_EVENT_QUERY,
      variables: { id },
    });
    return mapEvent(data?.event);
  }

  async list(params: ListEventsDtoInterface): Promise<PageMetaEventInterface> {
    const data = await this.graphqlClient.request<{
      events: PageMetaEventInterface;
    }>({
      baseUrl: this.eventBaseUrl,
      path: this.graphqlPath,
      query: LIST_EVENTS_QUERY,
      variables: {
        keyword: params.keyword,
        organizationid: params.organizationid,
        page: params.page ?? 1,
        perpage: params.perpage ?? 10,
      },
    });
    return mapPageMetaEvent(data?.events ?? {});
  }

  async getDistancesByEvent(event: string): Promise<DistanceInterface[]> {
    const data = await this.graphqlClient.request<{
      distancesByEvent: DistanceInterface[];
    }>({
      baseUrl: this.eventBaseUrl,
      path: this.graphqlPath,
      query: DISTANCES_BY_EVENT_QUERY,
      variables: { event },
    });
    return (data?.distancesByEvent ?? []).map(mapDistance);
  }

  async getConvocatoriesByEvent(
    eventOrUri: string,
    lang?: string,
  ): Promise<ConvocatoryInterface[]> {
    const data = await this.graphqlClient.request<{
      convocatoriesByEvent: ConvocatoryInterface[];
    }>({
      baseUrl: this.eventBaseUrl,
      path: this.graphqlPath,
      query: CONVOCATORIES_BY_EVENT_QUERY,
      variables: {
        eventOrUri,
        filter: lang ? { lang } : undefined,
      },
    });
    return (data?.convocatoriesByEvent ?? []).map(mapConvocatory);
  }
}
