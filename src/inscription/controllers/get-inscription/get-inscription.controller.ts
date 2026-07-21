import { Inject, Injectable } from '@nestjs/common';
import { Tool } from '@rekog/mcp-nest';
import { z } from 'zod';
import {
  GET_INSCRIPTION_SERVICE,
  type GetInscriptionServiceInterface,
} from '@inscription/domain/services/get-inscription-service.interface';
import { toToolText } from '@shared/infrastructure/utils/tool-response.util';

@Injectable()
export class GetInscriptionController {
  constructor(
    @Inject(GET_INSCRIPTION_SERVICE)
    private readonly getInscriptionService: GetInscriptionServiceInterface,
  ) {}

  @Tool({
    name: 'inscription_get',
    description:
      'Get a single inscription. Pass exactly one filter: inscriptionid (UUID) or slug (purchase code, e.g. ASDJWGYMVYPQQKG).',
    parameters: z
      .object({
        inscriptionid: z
          .string()
          .uuid()
          .optional()
          .describe('Inscription UUID'),
        slug: z
          .string()
          .optional()
          .describe('Inscription slug / purchase code'),
      })
      .refine(
        (v) => Boolean(v.inscriptionid) !== Boolean(v.slug),
        'Provide exactly one of inscriptionid or slug',
      ),
  })
  async get(params: { inscriptionid?: string; slug?: string }) {
    const result = await this.getInscriptionService.run(params);
    return toToolText(result);
  }
}
