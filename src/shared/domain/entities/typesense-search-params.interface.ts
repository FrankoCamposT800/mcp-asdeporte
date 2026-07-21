export interface TypesenseSearchParamsInterface {
  readonly q: string;
  readonly query_by?: string;
  readonly filter_by?: string;
  readonly sort_by?: string;
  readonly page?: number;
  readonly per_page?: number;
}
