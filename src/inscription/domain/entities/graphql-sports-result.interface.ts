export interface GraphqlSportTypeInterface {
  readonly sportid?: string;
  readonly name?: string;
  readonly total?: number;
}

export interface GraphqlSportsResultInterface {
  readonly EventsTotal?: number;
  readonly sports?: GraphqlSportTypeInterface[];
}
