import type { EventInterface } from '@event/domain/entities/event.interface';

export const GET_EVENT_SERVICE = Symbol('GetEventServiceInterface');

export interface GetEventServiceInterface {
  run(id: string): Promise<EventInterface | undefined>;
}
