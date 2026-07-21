import type { ConvocatoryInterface } from '@event/domain/entities/convocatory.interface';

export const GET_CONVOCATORIES_BY_EVENT_SERVICE = Symbol(
  'GetConvocatoriesByEventServiceInterface',
);

export interface GetConvocatoriesByEventServiceInterface {
  run(eventOrUri: string, lang?: string): Promise<ConvocatoryInterface[]>;
}
