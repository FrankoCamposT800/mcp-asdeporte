/** Raw document / hit from Typesense search proxy (loose). */
export interface TypesenseHitInterface {
  readonly document?: Record<string, unknown>;
  readonly eventid?: string;
  readonly official_name?: string;
  readonly friendly_name?: string;
  readonly uri?: string;
  readonly city?: string;
  readonly date?: string;
  readonly date_start?: string;
  readonly date_end?: string;
  readonly inscription_allow?: boolean;
  readonly published?: boolean;
  readonly event_type?: string;
  readonly organizationid?: string;
}

export interface TypesenseSearchRawInterface {
  readonly found?: number;
  readonly page?: number;
  readonly hits?: TypesenseHitInterface[];
}
