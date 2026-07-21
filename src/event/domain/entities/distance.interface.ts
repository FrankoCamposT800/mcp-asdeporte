export interface DistanceInterface {
  readonly distanceid?: string;
  readonly name?: string;
  readonly description?: string;
  readonly distance?: string;
  readonly distance_unit?: string;
  readonly type?: string;
  readonly stock?: number;
  readonly stock_remaining?: number;
  readonly disabled?: boolean;
  readonly distance_in_meters?: number;
}
