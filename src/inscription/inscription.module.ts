import { Module } from '@nestjs/common';
import { McpModule } from '@rekog/mcp-nest';
import { SharedModule } from '@shared/shared.module';
import { INSCRIPTION_READER } from '@inscription/domain/repositories/inscription-reader.interface';
import { InscriptionGraphqlRepository } from '@inscription/infrastructure/inscription-graphql.repository';
import { GET_INSCRIPTION_SERVICE } from '@inscription/domain/services/get-inscription-service.interface';
import { LIST_INSCRIPTIONS_BY_EVENT_SERVICE } from '@inscription/domain/services/list-inscriptions-by-event-service.interface';
import { LIST_INSCRIPTIONS_BY_USER_SERVICE } from '@inscription/domain/services/list-inscriptions-by-user-service.interface';
import { IS_INSCRIBED_SERVICE } from '@inscription/domain/services/is-inscribed-service.interface';
import { FIND_INSCRIPTION_TOTALS_SERVICE } from '@inscription/domain/services/find-inscription-totals-service.interface';
import { SEARCH_INSCRIPTIONS_SERVICE } from '@inscription/domain/services/search-inscriptions-service.interface';
import { NEXT_COMPETITIONS_SERVICE } from '@inscription/domain/services/next-competitions-service.interface';
import { SPORT_TYPES_BY_USER_SERVICE } from '@inscription/domain/services/sport-types-by-user-service.interface';
import { RECOVER_INSCRIPTION_SERVICE } from '@inscription/domain/services/recover-inscription-service.interface';
import { GET_CART_SERVICE } from '@inscription/domain/services/get-cart-service.interface';
import { LIST_CARTS_BY_USER_SERVICE } from '@inscription/domain/services/list-carts-by-user-service.interface';
import { GetInscriptionService } from '@inscription/application/get-inscription/get-inscription.service';
import { ListInscriptionsByEventService } from '@inscription/application/list-inscriptions-by-event/list-inscriptions-by-event.service';
import { ListInscriptionsByUserService } from '@inscription/application/list-inscriptions-by-user/list-inscriptions-by-user.service';
import { IsInscribedService } from '@inscription/application/is-inscribed/is-inscribed.service';
import { FindInscriptionTotalsService } from '@inscription/application/find-inscription-totals/find-inscription-totals.service';
import { SearchInscriptionsService } from '@inscription/application/search-inscriptions/search-inscriptions.service';
import { NextCompetitionsService } from '@inscription/application/next-competitions/next-competitions.service';
import { SportTypesByUserService } from '@inscription/application/sport-types-by-user/sport-types-by-user.service';
import { RecoverInscriptionService } from '@inscription/application/recover-inscription/recover-inscription.service';
import { GetCartService } from '@inscription/application/get-cart/get-cart.service';
import { ListCartsByUserService } from '@inscription/application/list-carts-by-user/list-carts-by-user.service';
import { GetInscriptionController } from '@inscription/controllers/get-inscription/get-inscription.controller';
import { ListInscriptionsByEventController } from '@inscription/controllers/list-inscriptions-by-event/list-inscriptions-by-event.controller';
import { ListInscriptionsByUserController } from '@inscription/controllers/list-inscriptions-by-user/list-inscriptions-by-user.controller';
import { IsInscribedController } from '@inscription/controllers/is-inscribed/is-inscribed.controller';
import { FindInscriptionTotalsController } from '@inscription/controllers/find-inscription-totals/find-inscription-totals.controller';
import { SearchInscriptionsController } from '@inscription/controllers/search-inscriptions/search-inscriptions.controller';
import { NextCompetitionsController } from '@inscription/controllers/next-competitions/next-competitions.controller';
import { SportTypesByUserController } from '@inscription/controllers/sport-types-by-user/sport-types-by-user.controller';
import { RecoverInscriptionController } from '@inscription/controllers/recover-inscription/recover-inscription.controller';
import { GetCartController } from '@inscription/controllers/get-cart/get-cart.controller';
import { ListCartsByUserController } from '@inscription/controllers/list-carts-by-user/list-carts-by-user.controller';

/**
 * MCP tools are NOT Nest HTTP controllers (`controllers:`).
 * They are providers with @Tool, registered via McpModule.forFeature.
 */
@Module({
  imports: [
    SharedModule,
    McpModule.forFeature(
      [
        GetInscriptionController,
        ListInscriptionsByEventController,
        ListInscriptionsByUserController,
        IsInscribedController,
        FindInscriptionTotalsController,
        SearchInscriptionsController,
        NextCompetitionsController,
        SportTypesByUserController,
        RecoverInscriptionController,
        GetCartController,
        ListCartsByUserController,
      ],
      'mcp-asdeporte',
    ),
  ],
  providers: [
    { provide: INSCRIPTION_READER, useClass: InscriptionGraphqlRepository },
    { provide: GET_INSCRIPTION_SERVICE, useClass: GetInscriptionService },
    {
      provide: LIST_INSCRIPTIONS_BY_EVENT_SERVICE,
      useClass: ListInscriptionsByEventService,
    },
    {
      provide: LIST_INSCRIPTIONS_BY_USER_SERVICE,
      useClass: ListInscriptionsByUserService,
    },
    { provide: IS_INSCRIBED_SERVICE, useClass: IsInscribedService },
    {
      provide: FIND_INSCRIPTION_TOTALS_SERVICE,
      useClass: FindInscriptionTotalsService,
    },
    {
      provide: SEARCH_INSCRIPTIONS_SERVICE,
      useClass: SearchInscriptionsService,
    },
    { provide: NEXT_COMPETITIONS_SERVICE, useClass: NextCompetitionsService },
    {
      provide: SPORT_TYPES_BY_USER_SERVICE,
      useClass: SportTypesByUserService,
    },
    {
      provide: RECOVER_INSCRIPTION_SERVICE,
      useClass: RecoverInscriptionService,
    },
    { provide: GET_CART_SERVICE, useClass: GetCartService },
    {
      provide: LIST_CARTS_BY_USER_SERVICE,
      useClass: ListCartsByUserService,
    },
    GetInscriptionController,
    ListInscriptionsByEventController,
    ListInscriptionsByUserController,
    IsInscribedController,
    FindInscriptionTotalsController,
    SearchInscriptionsController,
    NextCompetitionsController,
    SportTypesByUserController,
    RecoverInscriptionController,
    GetCartController,
    ListCartsByUserController,
  ],
})
export class InscriptionModule {}
