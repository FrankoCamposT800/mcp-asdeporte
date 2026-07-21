import { Inject, Injectable } from '@nestjs/common';
import { Tool } from '@rekog/mcp-nest';
import { z } from 'zod';
import {
  IS_INSCRIBED_SERVICE,
  type IsInscribedServiceInterface,
} from '@inscription/domain/services/is-inscribed-service.interface';
import { toToolText } from '@shared/infrastructure/utils/tool-response.util';

@Injectable()
export class IsInscribedController {
  constructor(
    @Inject(IS_INSCRIBED_SERVICE)
    private readonly isInscribedService: IsInscribedServiceInterface,
  ) {}

  @Tool({
    name: 'is_inscribed',
    description:
      'Check if a user is inscribed in an event. Returns matching inscriptions (empty if none). Chatbot must provide userid and eventid.',
    parameters: z.object({
      userid: z.string().describe('User UUID'),
      eventid: z.string().describe('Event UUID'),
    }),
  })
  async check({ userid, eventid }: { userid: string; eventid: string }) {
    const result = await this.isInscribedService.run(userid, eventid);
    return toToolText(result);
  }
}
