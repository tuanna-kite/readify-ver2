import { Controller } from '@nestjs/common';
import { CheckoutProcessService } from '../services/checkout-process.service';

@Controller('checkout-process')
export class CheckoutProcessController {
  constructor(private readonly checkoutProcessService: CheckoutProcessService) {}
}
