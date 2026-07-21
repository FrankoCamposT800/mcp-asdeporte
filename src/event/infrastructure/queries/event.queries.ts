export const EVENT_FIELDS = `
  eventid
  official_name
  friendly_name
  uri
  city
  address
  date
  date_start
  date_end
  inscription_allow
  published
  price_regular
  price_plus
  currency
  event_type
  organizationid
  short_description
  sports { name }
`;

export const GET_EVENT_QUERY = `
  query Event($id: String!) {
    event(id: $id) {
      ${EVENT_FIELDS}
    }
  }
`;

export const LIST_EVENTS_QUERY = `
  query Events($keyword: String, $organizationid: String, $page: Int, $perpage: Int) {
    events(keyword: $keyword, organizationid: $organizationid, page: $page, perpage: $perpage) {
      total
      page
      perpage
      totalpages
      records {
        ${EVENT_FIELDS}
      }
    }
  }
`;

export const DISTANCES_BY_EVENT_QUERY = `
  query DistancesByEvent($event: String!) {
    distancesByEvent(event: $event) {
      distanceid
      name
      description
      distance
      distance_unit
      type
      stock
      stock_remaining
      disabled
      distance_in_meters
    }
  }
`;

export const CONVOCATORIES_BY_EVENT_QUERY = `
  query ConvocatoriesByEvent($eventOrUri: String!, $filter: ConvocatoryFilter) {
    convocatoriesByEvent(eventOrUri: $eventOrUri, filter: $filter) {
      sectionid
      title
      eventid
      slug
      lang
      position
      enabled
      items {
        itemid
        content
        type
        position
        enabled
      }
    }
  }
`;
