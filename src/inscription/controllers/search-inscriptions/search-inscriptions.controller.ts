import { Inject, Injectable } from '@nestjs/common';
import { Tool } from '@rekog/mcp-nest';
import { z } from 'zod';
import {
  SEARCH_INSCRIPTIONS_SERVICE,
  type SearchInscriptionsServiceInterface,
} from '@inscription/domain/services/search-inscriptions-service.interface';
import { toToolText } from '@shared/infrastructure/utils/tool-response.util';

@Injectable()
export class SearchInscriptionsController {
  constructor(
    @Inject(SEARCH_INSCRIPTIONS_SERVICE)
    private readonly searchInscriptionsService: SearchInscriptionsServiceInterface,
  ) {}

  @Tool({
    name: 'inscription_search',
    description:
      'Search inscriptions inside an event by free text (name, email, folio, number). Prefer this over inscriptions_by_event when looking up a person.',
    parameters: z.object({
      filter: z.string().describe('Search text: name, email, folio, number'),
      eventid: z.string().describe('Event UUID'),
      page: z.number().int().min(1).optional().describe('Page (default 1)'),
      perpage: z
        .number()
        .int()
        .min(1)
        .optional()
        .describe('Page size (default 10)'),
    }),
  })
  async search(params: {
    filter: string;
    eventid: string;
    page?: number;
    perpage?: number;
  }) {
    const result = await this.searchInscriptionsService.run(params);
    return toToolText(result);
  }
}
