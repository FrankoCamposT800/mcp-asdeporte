import type { GraphqlEventInterface } from './graphql-event.interface';

export interface GraphqlPageMetaEventInterface {
  readonly total?: number;
  readonly page?: number;
  readonly perpage?: number;
  readonly totalpages?: number;
  readonly records?: ReadonlyArray<GraphqlEventInterface>;
}
