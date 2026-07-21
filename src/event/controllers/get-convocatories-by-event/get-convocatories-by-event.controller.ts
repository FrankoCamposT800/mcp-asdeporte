import { Inject, Injectable } from '@nestjs/common';
import { Tool } from '@rekog/mcp-nest';
import { z } from 'zod';
import {
  GET_CONVOCATORIES_BY_EVENT_SERVICE,
  type GetConvocatoriesByEventServiceInterface,
} from '@event/domain/services/get-convocatories-by-event-service.interface';
import { toToolText } from '@shared/infrastructure/utils/tool-response.util';

@Injectable()
export class GetConvocatoriesByEventController {
  constructor(
    @Inject(GET_CONVOCATORIES_BY_EVENT_SERVICE)
    private readonly getConvocatoriesByEventService: GetConvocatoriesByEventServiceInterface,
  ) {}

  @Tool({
    name: 'event_convocatories',
    description:
      'List convocatory sections and items for an event. Pass event UUID or uri. Optional lang filter (e.g. es, en).',
    parameters: z.object({
      eventOrUri: z.string().describe('Event UUID or uri'),
      lang: z.string().optional().describe('Language code, e.g. es or en'),
    }),
  })
  async getConvocatories({
    eventOrUri,
    lang,
  }: {
    eventOrUri: string;
    lang?: string;
  }) {
    const result = await this.getConvocatoriesByEventService.run(
      eventOrUri,
      lang,
    );
    return toToolText(result);
  }
}
