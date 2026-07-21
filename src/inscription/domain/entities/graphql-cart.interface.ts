import type { GraphqlInscriptionInterface } from './graphql-inscription.interface';

export interface GraphqlCartFederationInterface {
  readonly total?: number;
  readonly affiliationid?: string;
  readonly affiliation_type_name?: string;
  readonly slug?: string;
  readonly federationid?: string;
  readonly federation_name?: string;
}

export interface GraphqlCartStoreInterface {
  readonly cartstoreid?: string;
  readonly storeid?: string;
  readonly delivery_type?: string;
  readonly shipping_price?: number;
  readonly status?: string;
}

export interface GraphqlCartStoreItemInterface {
  readonly cartstoreitemid?: string;
  readonly status?: string;
  readonly price?: number;
  readonly total?: number;
  readonly discount?: number;
  readonly itemid?: string;
  readonly variantid?: string;
  readonly eventid?: string;
  readonly storeid?: string;
}

export interface GraphqlCartInterface {
  readonly cartid?: string;
  readonly slug?: string;
  readonly status?: string;
  readonly source?: string;
  readonly total?: number;
  readonly totalpayment?: number;
  readonly discount?: number;
  readonly cost_service?: number;
  readonly wallet?: number;
  readonly paymentmethodid?: string;
  readonly installments?: number;
  readonly installment_amount?: number;
  readonly installment_total?: number;
  readonly created_at?: string;
  readonly updated_at?: string;
  readonly inscriptions?: GraphqlInscriptionInterface[];
  readonly federations?: GraphqlCartFederationInterface[];
  readonly cartStore?: GraphqlCartStoreInterface;
  readonly cartStoreItems?: GraphqlCartStoreItemInterface[];
}

export interface GraphqlCartRecordsInterface {
  readonly total?: number;
  readonly page?: number;
  readonly perpage?: number;
  readonly totalpages?: number;
  readonly records?: GraphqlCartInterface[];
}
