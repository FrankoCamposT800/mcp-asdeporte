import { Module } from '@nestjs/common';
import { McpModule } from '@rekog/mcp-nest';
import { SharedModule } from '@shared/shared.module';
import { EVENT_READER } from '@event/domain/repositories/event-reader.interface';
import { EventGraphqlRepository } from '@event/infrastructure/event-graphql.repository';
import { SEARCH_EVENTS_SERVICE } from '@event/domain/services/search-events-service.interface';
import { GET_EVENT_SERVICE } from '@event/domain/services/get-event-service.interface';
import { LIST_EVENTS_SERVICE } from '@event/domain/services/list-events-service.interface';
import { GET_DISTANCES_BY_EVENT_SERVICE } from '@event/domain/services/get-distances-by-event-service.interface';
import { GET_CONVOCATORIES_BY_EVENT_SERVICE } from '@event/domain/services/get-convocatories-by-event-service.interface';
import { SearchEventsService } from '@event/application/search-events/search-events.service';
import { GetEventService } from '@event/application/get-event/get-event.service';
import { ListEventsService } from '@event/application/list-events/list-events.service';
import { GetDistancesByEventService } from '@event/application/get-distances-by-event/get-distances-by-event.service';
import { GetConvocatoriesByEventService } from '@event/application/get-convocatories-by-event/get-convocatories-by-event.service';
import { SearchEventsController } from '@event/controllers/search-events/search-events.controller';
import { GetEventController } from '@event/controllers/get-event/get-event.controller';
import { ListEventsController } from '@event/controllers/list-events/list-events.controller';
import { GetDistancesByEventController } from '@event/controllers/get-distances-by-event/get-distances-by-event.controller';
import { GetConvocatoriesByEventController } from '@event/controllers/get-convocatories-by-event/get-convocatories-by-event.controller';

/**
 * MCP tools are NOT Nest HTTP controllers (`controllers:`).
 * They are providers with @Tool, registered via McpModule.forFeature.
 */
@Module({
  imports: [
    SharedModule,
    McpModule.forFeature(
      [
        SearchEventsController,
        GetEventController,
        ListEventsController,
        GetDistancesByEventController,
        GetConvocatoriesByEventController,
      ],
      'mcp-asdeporte',
    ),
  ],
  providers: [
    { provide: EVENT_READER, useClass: EventGraphqlRepository },
    { provide: SEARCH_EVENTS_SERVICE, useClass: SearchEventsService },
    { provide: GET_EVENT_SERVICE, useClass: GetEventService },
    { provide: LIST_EVENTS_SERVICE, useClass: ListEventsService },
    {
      provide: GET_DISTANCES_BY_EVENT_SERVICE,
      useClass: GetDistancesByEventService,
    },
    {
      provide: GET_CONVOCATORIES_BY_EVENT_SERVICE,
      useClass: GetConvocatoriesByEventService,
    },
    SearchEventsController,
    GetEventController,
    ListEventsController,
    GetDistancesByEventController,
    GetConvocatoriesByEventController,
  ],
})
export class EventModule {}
