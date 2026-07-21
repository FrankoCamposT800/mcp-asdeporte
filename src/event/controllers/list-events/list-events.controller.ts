import { Inject, Injectable } from '@nestjs/common';
import { Tool } from '@rekog/mcp-nest';
import { z } from 'zod';
import {
  LIST_EVENTS_SERVICE,
  type ListEventsServiceInterface,
} from '@event/domain/services/list-events-service.interface';
import { toToolText } from '@shared/infrastructure/utils/tool-response.util';

@Injectable()
export class ListEventsController {
  constructor(
    @Inject(LIST_EVENTS_SERVICE)
    private readonly listEventsService: ListEventsServiceInterface,
  ) {}

  @Tool({
    name: 'event_list',
    description:
      'List events with optional keyword and organizationid filters. Paginated GraphQL listing.',
    parameters: z.object({
      keyword: z.string().optional().describe('Keyword filter'),
      organizationid: z.string().optional().describe('Organization UUID'),
      page: z.number().int().min(1).optional().describe('Page (default 1)'),
      perpage: z
        .number()
        .int()
        .min(1)
        .optional()
        .describe('Page size (default 10)'),
    }),
  })
  async list(params: {
    keyword?: string;
    organizationid?: string;
    page?: number;
    perpage?: number;
  }) {
    const result = await this.listEventsService.run(params);
    return toToolText(result);
  }
}
