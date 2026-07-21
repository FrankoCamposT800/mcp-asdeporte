import { Inject, Injectable } from '@nestjs/common';
import { Tool } from '@rekog/mcp-nest';
import { z } from 'zod';
import {
  FIND_INSCRIPTION_TOTALS_SERVICE,
  type FindInscriptionTotalsServiceInterface,
} from '@inscription/domain/services/find-inscription-totals-service.interface';
import { toToolText } from '@shared/infrastructure/utils/tool-response.util';

@Injectable()
export class FindInscriptionTotalsController {
  constructor(
    @Inject(FIND_INSCRIPTION_TOTALS_SERVICE)
    private readonly findInscriptionTotalsService: FindInscriptionTotalsServiceInterface,
  ) {}

  @Tool({
    name: 'inscription_totals',
    description:
      'Get inscription totals per event. Pass one or more eventids. Useful for "how many inscriptions does event X have?".',
    parameters: z.object({
      eventids: z
        .array(z.string())
        .min(1)
        .describe('List of event UUIDs'),
    }),
  })
  async totals({ eventids }: { eventids: string[] }) {
    const result = await this.findInscriptionTotalsService.run(eventids);
    return toToolText(result);
  }
}
