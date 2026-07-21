import { Inject, Injectable } from '@nestjs/common';
import { Tool } from '@rekog/mcp-nest';
import { z } from 'zod';
import {
  GET_EVENT_SERVICE,
  type GetEventServiceInterface,
} from '@event/domain/services/get-event-service.interface';
import { toToolText } from '@shared/infrastructure/utils/tool-response.util';

@Injectable()
export class GetEventController {
  constructor(
    @Inject(GET_EVENT_SERVICE)
    private readonly getEventService: GetEventServiceInterface,
  ) {}

  @Tool({
    name: 'event_get',
    description:
      'Get a single event by eventid (UUID) or uri. Returns lean event fields for chatbot use.',
    parameters: z.object({
      id: z.string().describe('Event UUID or uri'),
    }),
  })
  async get({ id }: { id: string }) {
    const result = await this.getEventService.run(id);
    return toToolText(result);
  }
}
