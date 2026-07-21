export interface GraphqlNextCompetitionInterface {
  readonly insc_inscriptionid?: string;
  readonly insc_status?: string;
  readonly insc_userid?: string;
  readonly insc_number?: number;
  readonly event_eventid?: string;
  readonly event_date?: string;
  readonly event_official_name?: string;
  readonly event_uri?: string;
  readonly event_address?: string;
  readonly event_short_description?: string;
}

export interface GraphqlNextCompetitionRecordsInterface {
  readonly total?: number;
  readonly page?: number;
  readonly perpage?: number;
  readonly totalpages?: number;
  readonly records?: GraphqlNextCompetitionInterface[];
}
