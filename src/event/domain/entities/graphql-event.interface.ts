import type { GraphqlSportInterface } from './graphql-sport.interface';

export interface GraphqlEventInterface {
  readonly eventid?: string;
  readonly official_name?: string;
  readonly friendly_name?: string;
  readonly uri?: string;
  readonly city?: string;
  readonly address?: string;
  readonly date?: string;
  readonly date_start?: string;
  readonly date_end?: string;
  readonly inscription_allow?: boolean;
  readonly published?: boolean;
  readonly price_regular?: number;
  readonly price_plus?: number;
  readonly currency?: string;
  readonly event_type?: string;
  readonly organizationid?: string;
  readonly short_description?: string;
  readonly sports?: ReadonlyArray<GraphqlSportInterface | string>;
}
