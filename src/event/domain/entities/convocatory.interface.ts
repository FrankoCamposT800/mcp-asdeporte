export interface ConvocatoryItemInterface {
  readonly itemid?: string;
  readonly title?: string;
  readonly content?: string;
  readonly type?: string;
  readonly position?: number;
  readonly enabled?: boolean;
}

export interface ConvocatoryInterface {
  readonly sectionid?: string;
  readonly title?: string;
  readonly eventid?: string;
  readonly slug?: string;
  readonly lang?: string;
  readonly position?: number;
  readonly enabled?: boolean;
  readonly items?: ConvocatoryItemInterface[];
}
