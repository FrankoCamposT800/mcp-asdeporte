import { Inject, Injectable } from '@nestjs/common';
import { Tool } from '@rekog/mcp-nest';
import { z } from 'zod';
import {
  NEXT_COMPETITIONS_SERVICE,
  type NextCompetitionsServiceInterface,
} from '@inscription/domain/services/next-competitions-service.interface';
import { toToolText } from '@shared/infrastructure/utils/tool-response.util';

@Injectable()
export class NextCompetitionsController {
  constructor(
    @Inject(NEXT_COMPETITIONS_SERVICE)
    private readonly nextCompetitionsService: NextCompetitionsServiceInterface,
  ) {}

  @Tool({
    name: 'user_next_competitions',
    description:
      'List upcoming competitions for a user (future events with inscription). Chatbot must provide userid.',
    parameters: z.object({
      userid: z.string().describe('User UUID'),
      page: z.number().int().min(1).optional().describe('Page (default 1)'),
      perpage: z
        .number()
        .int()
        .min(1)
        .optional()
        .describe('Page size (default 10)'),
    }),
  })
  async list(params: { userid: string; page?: number; perpage?: number }) {
    const result = await this.nextCompetitionsService.run(params);
    return toToolText(result);
  }
}
