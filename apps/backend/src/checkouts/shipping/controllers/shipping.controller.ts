import { Controller } from '@nestjs/common';
import { ShippingService } from '../services/shipping.service';

@Controller('shipping')
export class ShippingController {
  constructor(private readonly shippingService: ShippingService) {}
}
