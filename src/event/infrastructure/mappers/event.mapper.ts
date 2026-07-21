import type { EventInterface } from '@event/domain/entities/event.interface';
import type { PageMetaEventInterface } from '@event/domain/entities/page-meta-event.interface';
import type { DistanceInterface } from '@event/domain/entities/distance.interface';
import type { ConvocatoryInterface } from '@event/domain/entities/convocatory.interface';
import type {
  EventSearchHitInterface,
  EventSearchResultInterface,
} from '@event/domain/entities/event-search-result.interface';
import type { GraphqlEventInterface } from '@event/domain/entities/graphql-event.interface';
import type { GraphqlPageMetaEventInterface } from '@event/domain/entities/graphql-page-meta-event.interface';
import type {
  TypesenseHitInterface,
  TypesenseSearchRawInterface,
} from '@event/domain/entities/typesense-search-raw.interface';

function pickDefined<T extends Record<string, unknown>>(obj: T): Partial<T> {
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== undefined && v !== null),
  ) as Partial<T>;
}

export function mapEvent(
  raw?: GraphqlEventInterface,
): EventInterface | undefined {
  if (!raw?.eventid) return undefined;

  const sports = Array.isArray(raw.sports)
    ? raw.sports
        .map((s) => (typeof s === 'string' ? s : s?.name))
        .filter((s): s is string => Boolean(s))
    : undefined;

  return {
    eventid: raw.eventid,
    ...pickDefined({
      official_name: raw.official_name,
      friendly_name: raw.friendly_name,
      uri: raw.uri,
      city: raw.city,
      address: raw.address,
      date: raw.date,
      date_start: raw.date_start,
      date_end: raw.date_end,
      inscription_allow: raw.inscription_allow,
      published: raw.published,
      price_regular: raw.price_regular,
      price_plus: raw.price_plus,
      currency: raw.currency,
      event_type: raw.event_type,
      organizationid: raw.organizationid,
      short_description: raw.short_description,
      sports,
    }),
  };
}

export function mapPageMetaEvent(
  raw: GraphqlPageMetaEventInterface,
): PageMetaEventInterface {
  return {
    total: raw.total ?? 0,
    page: raw.page ?? 1,
    perpage: raw.perpage ?? 10,
    totalpages: raw.totalpages ?? 0,
    records: (raw.records ?? [])
      .map((r) => mapEvent(r))
      .filter((e): e is EventInterface => e !== undefined),
  };
}

export function mapDistance(raw: DistanceInterface): DistanceInterface {
  return pickDefined({
    distanceid: raw.distanceid,
    name: raw.name,
    description: raw.description,
    distance: raw.distance,
    distance_unit: raw.distance_unit,
    type: raw.type,
    stock: raw.stock,
    stock_remaining: raw.stock_remaining,
    disabled: raw.disabled,
    distance_in_meters: raw.distance_in_meters,
  });
}

export function mapConvocatory(raw: ConvocatoryInterface): ConvocatoryInterface {
  return pickDefined({
    sectionid: raw.sectionid,
    title: raw.title,
    eventid: raw.eventid,
    slug: raw.slug,
    lang: raw.lang,
    position: raw.position,
    enabled: raw.enabled,
    items: raw.items?.map((item) =>
      pickDefined({
        itemid: item.itemid,
        title: item.title,
        content: item.content,
        type: item.type,
        position: item.position,
        enabled: item.enabled,
      }),
    ),
  });
}

export function mapEventSearchHit(
  raw: TypesenseHitInterface,
): EventSearchHitInterface {
  const doc = (raw.document ?? raw) as TypesenseHitInterface;
  return pickDefined({
    eventid: asString(doc.eventid),
    official_name: asString(doc.official_name),
    friendly_name: asString(doc.friendly_name),
    uri: asString(doc.uri),
    city: asString(doc.city),
    date: asString(doc.date),
    date_start: asString(doc.date_start),
    date_end: asString(doc.date_end),
    inscription_allow: asBoolean(doc.inscription_allow),
    published: asBoolean(doc.published),
    event_type: asString(doc.event_type),
    organizationid: asString(doc.organizationid),
  });
}

export function mapEventSearchResult(
  raw: TypesenseSearchRawInterface,
): EventSearchResultInterface {
  return {
    found: raw.found ?? 0,
    page: raw.page ?? 1,
    hits: (raw.hits ?? []).map(mapEventSearchHit),
  };
}

function asString(value: unknown): string | undefined {
  return typeof value === 'string' ? value : undefined;
}

function asBoolean(value: unknown): boolean | undefined {
  return typeof value === 'boolean' ? value : undefined;
}
