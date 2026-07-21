export interface GraphqlRequestOptionsInterface {
  readonly query: string;
  readonly variables?: Record<string, unknown>;
  readonly baseUrl: string;
  readonly path?: string;
}
