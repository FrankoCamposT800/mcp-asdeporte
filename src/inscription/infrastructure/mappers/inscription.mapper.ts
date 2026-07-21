import type { InscriptionInterface } from '@inscription/domain/entities/inscription.interface';
import type { InscriptionRecordsInterface } from '@inscription/domain/entities/inscription-records.interface';
import type { TotalByEventInterface } from '@inscription/domain/entities/total-by-event.interface';
import type { NextCompetitionInterface } from '@inscription/domain/entities/next-competition.interface';
import type { NextCompetitionRecordsInterface } from '@inscription/domain/entities/next-competition-records.interface';
import type {
  SportTypeInterface,
  SportsResultInterface,
} from '@inscription/domain/entities/sports-result.interface';
import type {
  CartFederationLeanInterface,
  CartInterface,
  CartStoreItemLeanInterface,
  CartStoreLeanInterface,
} from '@inscription/domain/entities/cart.interface';
import type { CartRecordsInterface } from '@inscription/domain/entities/cart-records.interface';
import type { GraphqlInscriptionInterface } from '@inscription/domain/entities/graphql-inscription.interface';
import type { GraphqlInscriptionRecordsInterface } from '@inscription/domain/entities/graphql-inscription-records.interface';
import type { GraphqlTotalByEventInterface } from '@inscription/domain/entities/graphql-total-by-event.interface';
import type {
  GraphqlNextCompetitionInterface,
  GraphqlNextCompetitionRecordsInterface,
} from '@inscription/domain/entities/graphql-next-competition.interface';
import type { GraphqlSportsResultInterface } from '@inscription/domain/entities/graphql-sports-result.interface';
import type {
  GraphqlCartFederationInterface,
  GraphqlCartInterface,
  GraphqlCartRecordsInterface,
  GraphqlCartStoreInterface,
  GraphqlCartStoreItemInterface,
} from '@inscription/domain/entities/graphql-cart.interface';

function pickDefined<T extends Record<string, unknown>>(obj: T): Partial<T> {
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== undefined && v !== null),
  ) as Partial<T>;
}

export function mapInscription(
  raw?: GraphqlInscriptionInterface,
): InscriptionInterface | undefined {
  if (!raw?.inscriptionid || !raw?.userid) return undefined;

  return {
    inscriptionid: raw.inscriptionid,
    userid: raw.userid,
    ...pickDefined({
      eventid: raw.eventid,
      slug: raw.slug,
      status: raw.status,
      folio: raw.folio,
      first_name: raw.first_name,
      last_name: raw.last_name,
      second_last_name: raw.second_last_name,
      email: raw.email,
      phone: raw.phone,
      cellphone: raw.cellphone,
      gender: raw.gender,
      birthdate: raw.birthdate,
      assigned_number: raw.assigned_number,
      total: raw.total,
      totalpayment: raw.totalpayment,
      price: raw.price,
      distanceid: raw.distanceid,
      categoryid: raw.categoryid,
      organizationid: raw.organizationid,
      created_at: raw.created_at,
    }),
  };
}

export function mapInscriptionRecords(
  raw: GraphqlInscriptionRecordsInterface,
): InscriptionRecordsInterface {
  return {
    total: raw.total ?? 0,
    page: raw.page ?? 1,
    perpage: raw.perpage ?? 10,
    totalpages: raw.totalpages ?? 0,
    records: (raw.records ?? [])
      .map((r) => mapInscription(r))
      .filter((e): e is InscriptionInterface => e !== undefined),
  };
}

export function mapTotalByEvent(
  raw: GraphqlTotalByEventInterface,
): TotalByEventInterface {
  return pickDefined({
    eventid: raw.eventid,
    total: raw.total,
  });
}

export function mapNextCompetition(
  raw: GraphqlNextCompetitionInterface,
): NextCompetitionInterface {
  return pickDefined({
    inscriptionid: raw.insc_inscriptionid,
    status: raw.insc_status,
    userid: raw.insc_userid,
    assigned_number: raw.insc_number,
    eventid: raw.event_eventid,
    event_date: raw.event_date,
    official_name: raw.event_official_name,
    uri: raw.event_uri,
    address: raw.event_address,
    short_description: raw.event_short_description,
  });
}

export function mapNextCompetitionRecords(
  raw: GraphqlNextCompetitionRecordsInterface,
): NextCompetitionRecordsInterface {
  return {
    total: raw.total ?? 0,
    page: raw.page ?? 1,
    perpage: raw.perpage ?? 10,
    totalpages: raw.totalpages ?? 0,
    records: (raw.records ?? []).map(mapNextCompetition),
  };
}

export function mapSportsResult(
  raw?: GraphqlSportsResultInterface,
): SportsResultInterface {
  const sports: SportTypeInterface[] = (raw?.sports ?? []).map((s) =>
    pickDefined({
      sportid: s.sportid,
      name: s.name,
      total: s.total,
    }),
  );

  return {
    ...pickDefined({
      events_total: raw?.EventsTotal,
    }),
    sports,
  };
}

function mapCartFederation(
  raw: GraphqlCartFederationInterface,
): CartFederationLeanInterface {
  return pickDefined({
    total: raw.total,
    affiliationid: raw.affiliationid,
    affiliation_type_name: raw.affiliation_type_name,
    slug: raw.slug,
    federationid: raw.federationid,
    federation_name: raw.federation_name,
  });
}

function mapCartStore(
  raw?: GraphqlCartStoreInterface,
): CartStoreLeanInterface | undefined {
  if (!raw) return undefined;
  return pickDefined({
    cartstoreid: raw.cartstoreid,
    storeid: raw.storeid,
    delivery_type: raw.delivery_type,
    shipping_price: raw.shipping_price,
    status: raw.status,
  });
}

function mapCartStoreItem(
  raw: GraphqlCartStoreItemInterface,
): CartStoreItemLeanInterface {
  return pickDefined({
    cartstoreitemid: raw.cartstoreitemid,
    status: raw.status,
    price: raw.price,
    total: raw.total,
    discount: raw.discount,
    itemid: raw.itemid,
    variantid: raw.variantid,
    eventid: raw.eventid,
    storeid: raw.storeid,
  });
}

export function mapCart(
  raw?: GraphqlCartInterface,
): CartInterface | undefined {
  if (!raw?.cartid) return undefined;

  const inscriptions = (raw.inscriptions ?? [])
    .map((r) => mapInscription(r))
    .filter((e): e is InscriptionInterface => e !== undefined);

  const federations = (raw.federations ?? []).map(mapCartFederation);
  const cartStore = mapCartStore(raw.cartStore);
  const cartStoreItems = (raw.cartStoreItems ?? []).map(mapCartStoreItem);

  return {
    cartid: raw.cartid,
    ...pickDefined({
      slug: raw.slug,
      status: raw.status,
      source: raw.source,
      total: raw.total,
      totalpayment: raw.totalpayment,
      discount: raw.discount,
      cost_service: raw.cost_service,
      wallet: raw.wallet,
      paymentmethodid: raw.paymentmethodid,
      installments: raw.installments,
      installment_amount: raw.installment_amount,
      installment_total: raw.installment_total,
      created_at: raw.created_at,
      updated_at: raw.updated_at,
      cartStore,
    }),
    ...(inscriptions.length > 0 ? { inscriptions } : {}),
    ...(federations.length > 0 ? { federations } : {}),
    ...(cartStoreItems.length > 0 ? { cartStoreItems } : {}),
  };
}

export function mapCartRecords(
  raw: GraphqlCartRecordsInterface,
): CartRecordsInterface {
  return {
    total: raw.total ?? 0,
    page: raw.page ?? 1,
    perpage: raw.perpage ?? 10,
    totalpages: raw.totalpages ?? 0,
    records: (raw.records ?? [])
      .map((r) => mapCart(r))
      .filter((e): e is CartInterface => e !== undefined),
  };
}
