export const INSCRIPTION_FIELDS = `
  inscriptionid
  userid
  eventid
  slug
  status
  folio
  first_name
  last_name
  second_last_name
  email
  phone
  cellphone
  gender
  birthdate
  assigned_number
  total
  totalpayment
  price
  distanceid
  categoryid
  organizationid
  created_at
`;

export const GET_INSCRIPTION_QUERY = `
  query Inscription($inscriptionid: String, $slug: String) {
    inscription(inscriptionid: $inscriptionid, slug: $slug) {
      ${INSCRIPTION_FIELDS}
    }
  }
`;

export const LIST_BY_EVENT_QUERY = `
  query InscriptionsByEvent(
    $eventid: UUID!
    $page: Int
    $perpage: Int
    $status: PaymentStatusEnum
    $userid: UUID
    $filter: String
  ) {
    inscriptionsByEvent(
      eventid: $eventid
      page: $page
      perpage: $perpage
      status: $status
      userid: $userid
      filter: $filter
    ) {
      total
      page
      perpage
      totalpages
      records {
        ${INSCRIPTION_FIELDS}
      }
    }
  }
`;

export const LIST_BY_USER_QUERY = `
  query InscriptionsByUser(
    $userid: UUID!
    $page: Int
    $perpage: Int
    $status: PaymentStatusEnum
    $from: String
    $to: String
    $eventname: String
  ) {
    inscriptionsByUser(
      userid: $userid
      page: $page
      perpage: $perpage
      status: $status
      from: $from
      to: $to
      eventname: $eventname
    ) {
      total
      page
      perpage
      totalpages
      records {
        ${INSCRIPTION_FIELDS}
      }
    }
  }
`;

export const IS_INSCRIBED_QUERY = `
  query IsInscribed($userid: UUID!, $eventid: UUID!) {
    isInscribed(userid: $userid, eventid: $eventid) {
      ${INSCRIPTION_FIELDS}
    }
  }
`;

export const FIND_TOTALS_QUERY = `
  query FindTotalByEvents($eventids: [String]) {
    findTotalByEvents(eventids: $eventids) {
      eventid
      total
    }
  }
`;

export const SEARCH_INSCRIPTIONS_QUERY = `
  query Searcher($filter: String!, $eventid: UUID!, $page: Int, $perpage: Int) {
    searcher(filter: $filter, eventid: $eventid, page: $page, perpage: $perpage) {
      total
      page
      perpage
      totalpages
      records {
        ${INSCRIPTION_FIELDS}
      }
    }
  }
`;

export const NEXT_COMPETITIONS_QUERY = `
  query NextCompetition($userid: String!, $page: Int, $perpage: Int) {
    nextCompetition(userid: $userid, page: $page, perpage: $perpage) {
      total
      page
      perpage
      totalpages
      records {
        insc_inscriptionid
        insc_status
        insc_userid
        insc_number
        event_eventid
        event_date
        event_official_name
        event_uri
        event_address
        event_short_description
      }
    }
  }
`;

export const SPORT_TYPES_BY_USER_QUERY = `
  query GetSportTypesByUser($userid: UUID!) {
    getSportTypesByUser(userid: $userid) {
      EventsTotal
      sports {
        sportid
        name
        total
      }
    }
  }
`;

export const RECOVER_INSCRIPTION_QUERY = `
  query RecoveryInscription(
    $full_name: String!
    $birthdate: Datetime!
    $eventid: UUID!
  ) {
    recoveryInscription(
      full_name: $full_name
      birthdate: $birthdate
      eventid: $eventid
    ) {
      ${INSCRIPTION_FIELDS}
    }
  }
`;

const CART_LEAN_FIELDS = `
  cartid
  slug
  status
  source
  total
  totalpayment
  discount
  cost_service
  wallet
  paymentmethodid
  installments
  installment_amount
  installment_total
  created_at
  updated_at
  inscriptions {
    ${INSCRIPTION_FIELDS}
  }
  federations {
    total
    affiliationid
    affiliation_type_name
    slug
    federationid
    federation_name
  }
  cartStore {
    cartstoreid
    storeid
    delivery_type
    shipping_price
    status
  }
  cartStoreItems {
    cartstoreitemid
    status
    price
    total
    discount
    itemid
    variantid
    eventid
    storeid
  }
`;

export const GET_CART_QUERY = `
  query Cart($cartid: String!) {
    cart(cartid: $cartid) {
      ${CART_LEAN_FIELDS}
    }
  }
`;

export const LIST_CARTS_BY_USER_QUERY = `
  query CartsByUser($userid: UUID!, $page: Int, $perpage: Int) {
    cartsByUser(userid: $userid, page: $page, perpage: $perpage) {
      total
      page
      perpage
      totalpages
      records {
        ${CART_LEAN_FIELDS}
      }
    }
  }
`;
