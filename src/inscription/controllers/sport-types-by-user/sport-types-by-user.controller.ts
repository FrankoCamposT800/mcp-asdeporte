import { Inject, Injectable } from '@nestjs/common';
import { Tool } from '@rekog/mcp-nest';
import { z } from 'zod';
import {
  SPORT_TYPES_BY_USER_SERVICE,
  type SportTypesByUserServiceInterface,
} from '@inscription/domain/services/sport-types-by-user-service.interface';
import { toToolText } from '@shared/infrastructure/utils/tool-response.util';

@Injectable()
export class SportTypesByUserController {
  constructor(
    @Inject(SPORT_TYPES_BY_USER_SERVICE)
    private readonly sportTypesByUserService: SportTypesByUserServiceInterface,
  ) {}

  @Tool({
    name: 'user_sport_types',
    description:
      'Sports / event types a user has inscribed in (with counts). Chatbot must provide userid.',
    parameters: z.object({
      userid: z.string().describe('User UUID'),
    }),
  })
  async get({ userid }: { userid: string }) {
    const result = await this.sportTypesByUserService.run(userid);
    return toToolText(result);
  }
}
