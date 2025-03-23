import { Controller } from '@nestjs/common';
import { DiscountsService } from './providers/discounts.service';

@Controller('discounts')
export class DiscountsController {
  constructor(private readonly discountsService: DiscountsService) {}
}
