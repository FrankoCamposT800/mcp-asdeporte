import { Inject, Injectable } from '@nestjs/common';
import { Tool } from '@rekog/mcp-nest';
import { z } from 'zod';
import {
  GET_DISTANCES_BY_EVENT_SERVICE,
  type GetDistancesByEventServiceInterface,
} from '@event/domain/services/get-distances-by-event-service.interface';
import { toToolText } from '@shared/infrastructure/utils/tool-response.util';

@Injectable()
export class GetDistancesByEventController {
  constructor(
    @Inject(GET_DISTANCES_BY_EVENT_SERVICE)
    private readonly getDistancesByEventService: GetDistancesByEventServiceInterface,
  ) {}

  @Tool({
    name: 'event_distances',
    description:
      'List distances/modalities for an event (stock, name, unit). Pass event UUID or uri.',
    parameters: z.object({
      event: z.string().describe('Event UUID or uri'),
    }),
  })
  async getDistances({ event }: { event: string }) {
    const result = await this.getDistancesByEventService.run(event);
    return toToolText(result);
  }
}
