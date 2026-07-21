export interface SportTypeInterface {
  readonly sportid?: string;
  readonly name?: string;
  readonly total?: number;
}

export interface SportsResultInterface {
  readonly events_total?: number;
  readonly sports: SportTypeInterface[];
}
