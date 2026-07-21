import { Inject, Injectable } from '@nestjs/common';
import { Tool } from '@rekog/mcp-nest';
import { z } from 'zod';
import {
  RECOVER_INSCRIPTION_SERVICE,
  type RecoverInscriptionServiceInterface,
} from '@inscription/domain/services/recover-inscription-service.interface';
import { toToolText } from '@shared/infrastructure/utils/tool-response.util';

@Injectable()
export class RecoverInscriptionController {
  constructor(
    @Inject(RECOVER_INSCRIPTION_SERVICE)
    private readonly recoverInscriptionService: RecoverInscriptionServiceInterface,
  ) {}

  @Tool({
    name: 'inscription_recovery',
    description:
      'Recover an inscription by full name + birthdate + eventid. Sensitive: chatbot should verify user identity before calling. birthdate ISO (e.g. 1978-06-13 or full datetime).',
    parameters: z.object({
      full_name: z.string().describe('Full name as registered'),
      birthdate: z
        .string()
        .describe('Birthdate ISO, e.g. 1978-06-13T12:00:00.000Z'),
      eventid: z.string().describe('Event UUID'),
    }),
  })
  async recover(params: {
    full_name: string;
    birthdate: string;
    eventid: string;
  }) {
    const result = await this.recoverInscriptionService.run(params);
    return toToolText(result);
  }
}
