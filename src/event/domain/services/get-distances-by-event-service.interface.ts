import type { DistanceInterface } from '@event/domain/entities/distance.interface';

export const GET_DISTANCES_BY_EVENT_SERVICE = Symbol(
  'GetDistancesByEventServiceInterface',
);

export interface GetDistancesByEventServiceInterface {
  run(event: string): Promise<DistanceInterface[]>;
}
