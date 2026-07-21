import type { GraphqlInscriptionInterface } from './graphql-inscription.interface';

export interface GraphqlInscriptionRecordsInterface {
  readonly total?: number;
  readonly page?: number;
  readonly perpage?: number;
  readonly totalpages?: number;
  readonly records?: ReadonlyArray<GraphqlInscriptionInterface>;
}
