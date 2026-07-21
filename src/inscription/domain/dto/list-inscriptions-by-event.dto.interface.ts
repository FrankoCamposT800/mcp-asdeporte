export interface ListInscriptionsByEventDtoInterface {
  readonly eventid: string;
  readonly page?: number;
  readonly perpage?: number;
  readonly status?: string;
  readonly userid?: string;
  readonly filter?: string;
}
