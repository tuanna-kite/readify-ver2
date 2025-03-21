import { Controller } from '@nestjs/common';
import { CouponsService } from './providers/coupons.service';

@Controller('coupons')
export class CouponsController {
  constructor(private readonly couponsService: CouponsService) {}
}
