import { Controller } from '@nestjs/common';
import { VouchersService } from './providers/vouchers.service';

@Controller('vouchers')
export class VouchersController {
  constructor(private readonly vouchersService: VouchersService) {}
}
