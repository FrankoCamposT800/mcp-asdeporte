import { Inject, Injectable } from '@nestjs/common';
import { Tool } from '@rekog/mcp-nest';
import { z } from 'zod';
import {
  LIST_INSCRIPTIONS_BY_USER_SERVICE,
  type ListInscriptionsByUserServiceInterface,
} from '@inscription/domain/services/list-inscriptions-by-user-service.interface';
import { toToolText } from '@shared/infrastructure/utils/tool-response.util';

@Injectable()
export class ListInscriptionsByUserController {
  constructor(
    @Inject(LIST_INSCRIPTIONS_BY_USER_SERVICE)
    private readonly listInscriptionsByUserService: ListInscriptionsByUserServiceInterface,
  ) {}

  @Tool({
    name: 'inscriptions_by_user',
    description:
      'List inscriptions for a user. Optional date range, status, eventname. Paginated. Chatbot must provide userid.',
    parameters: z.object({
      userid: z.string().describe('User UUID'),
      page: z.number().int().min(1).optional().describe('Page (default 1)'),
      perpage: z
        .number()
        .int()
        .min(1)
        .optional()
        .describe('Page size (default 10)'),
      status: z.string().optional().describe('Payment status filter'),
      from: z.string().optional().describe('Start date ISO'),
      to: z.string().optional().describe('End date ISO'),
      eventname: z.string().optional().describe('Filter by event name'),
    }),
  })
  async list(params: {
    userid: string;
    page?: number;
    perpage?: number;
    status?: string;
    from?: string;
    to?: string;
    eventname?: string;
  }) {
    const result = await this.listInscriptionsByUserService.run(params);
    return toToolText(result);
  }
}
