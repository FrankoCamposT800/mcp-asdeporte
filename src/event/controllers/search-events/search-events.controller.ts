import { Inject, Injectable } from '@nestjs/common';
import { Tool } from '@rekog/mcp-nest';
import { z } from 'zod';
import {
  SEARCH_EVENTS_SERVICE,
  type SearchEventsServiceInterface,
} from '@event/domain/services/search-events-service.interface';
import { toToolText } from '@shared/infrastructure/utils/tool-response.util';

@Injectable()
export class SearchEventsController {
  constructor(
    @Inject(SEARCH_EVENTS_SERVICE)
    private readonly searchEventsService: SearchEventsServiceInterface,
  ) {}

  @Tool({
    name: 'event_search',
    description:
      'Search events via Typesense full-text. Use for queries like "maratones in CDMX with open registration". ' +
      'Supports filter_by (e.g. inscription_allow:true && city:CDMX), sort_by (e.g. epoch_date:desc), pagination.',
    parameters: z.object({
      q: z
        .string()
        .describe('Search text. Use * to match all when filtering only.'),
      query_by: z
        .string()
        .optional()
        .describe(
          'Comma-separated fields to search. Default: official_name,friendly_name,city,uri,region,sports',
        ),
      filter_by: z
        .string()
        .optional()
        .describe(
          'Typesense filter_by. Example: inscription_allow:true && city:CDMX',
        ),
      sort_by: z
        .string()
        .optional()
        .describe('Sort expression. Example: epoch_date:desc'),
      page: z.number().int().min(1).optional().describe('Page number (default 1)'),
      per_page: z
        .number()
        .int()
        .min(1)
        .max(250)
        .optional()
        .describe('Results per page (default 20)'),
    }),
  })
  async search(params: {
    q: string;
    query_by?: string;
    filter_by?: string;
    sort_by?: string;
    page?: number;
    per_page?: number;
  }) {
    const result = await this.searchEventsService.run(params);
    return toToolText(result);
  }
}
