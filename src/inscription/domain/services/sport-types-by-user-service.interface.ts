import type { SportsResultInterface } from '@inscription/domain/entities/sports-result.interface';

export const SPORT_TYPES_BY_USER_SERVICE = Symbol(
  'SportTypesByUserServiceInterface',
);

export interface SportTypesByUserServiceInterface {
  run(userid: string): Promise<SportsResultInterface>;
}
