import { Inject, Injectable } from '@nestjs/common';
import { Tool } from '@rekog/mcp-nest';
import { z } from 'zod';
import {
  LIST_CARTS_BY_USER_SERVICE,
  type ListCartsByUserServiceInterface,
} from '@inscription/domain/services/list-carts-by-user-service.interface';
import { toToolText } from '@shared/infrastructure/utils/tool-response.util';

@Injectable()
export class ListCartsByUserController {
  constructor(
    @Inject(LIST_CARTS_BY_USER_SERVICE)
    private readonly listCartsByUserService: ListCartsByUserServiceInterface,
  ) {}

  @Tool({
    name: 'carts_by_user',
    description:
      'List carts for a user (paginated). Lean fields only. Chatbot must provide userid.',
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
    const result = await this.listCartsByUserService.run(params);
    return toToolText(result);
  }
}
