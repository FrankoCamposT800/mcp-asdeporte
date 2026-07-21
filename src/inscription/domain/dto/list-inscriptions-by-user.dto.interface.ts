export interface ListInscriptionsByUserDtoInterface {
  readonly userid: string;
  readonly page?: number;
  readonly perpage?: number;
  readonly status?: string;
  readonly from?: string;
  readonly to?: string;
  readonly eventname?: string;
}
