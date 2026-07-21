import { Inject, Injectable } from '@nestjs/common';
import { Tool } from '@rekog/mcp-nest';
import { z } from 'zod';
import {
  LIST_INSCRIPTIONS_BY_EVENT_SERVICE,
  type ListInscriptionsByEventServiceInterface,
} from '@inscription/domain/services/list-inscriptions-by-event-service.interface';
import { toToolText } from '@shared/infrastructure/utils/tool-response.util';

@Injectable()
export class ListInscriptionsByEventController {
  constructor(
    @Inject(LIST_INSCRIPTIONS_BY_EVENT_SERVICE)
    private readonly listInscriptionsByEventService: ListInscriptionsByEventServiceInterface,
  ) {}

  @Tool({
    name: 'inscriptions_by_event',
    description:
      'List inscriptions for an event. Optional filters: status (paid, cancelled, pending_payment, etc.), userid, free-text filter. Paginated.',
    parameters: z.object({
      eventid: z.string().describe('Event UUID'),
      page: z.number().int().min(1).optional().describe('Page (default 1)'),
      perpage: z
        .number()
        .int()
        .min(1)
        .optional()
        .describe('Page size (default 10)'),
      status: z
        .string()
        .optional()
        .describe('Payment status: paid, cancelled, pending_payment, created, payment_declined'),
      userid: z.string().optional().describe('Filter by user UUID'),
      filter: z
        .string()
        .optional()
        .describe('Free text: name, email, folio, number'),
    }),
  })
  async list(params: {
    eventid: string;
    page?: number;
    perpage?: number;
    status?: string;
    userid?: string;
    filter?: string;
  }) {
    const result = await this.listInscriptionsByEventService.run(params);
    return toToolText(result);
  }
}
