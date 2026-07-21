import { Inject, Injectable } from '@nestjs/common';
import { Tool } from '@rekog/mcp-nest';
import { z } from 'zod';
import {
  GET_CART_SERVICE,
  type GetCartServiceInterface,
} from '@inscription/domain/services/get-cart-service.interface';
import { toToolText } from '@shared/infrastructure/utils/tool-response.util';

@Injectable()
export class GetCartController {
  constructor(
    @Inject(GET_CART_SERVICE)
    private readonly getCartService: GetCartServiceInterface,
  ) {}

  @Tool({
    name: 'cart_get',
    description:
      'Get a cart by cartid (status, totals, inscriptions lean, store items). No payment secrets (cards, SPEI, gateway ids).',
    parameters: z.object({
      cartid: z.string().uuid().describe('Cart UUID'),
    }),
  })
  async get({ cartid }: { cartid: string }) {
    const result = await this.getCartService.run({ cartid });
    return toToolText(result);
  }
}
