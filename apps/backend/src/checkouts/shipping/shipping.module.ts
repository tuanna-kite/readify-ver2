import { Module } from '@nestjs/common';
import { ShippingService } from './services/shipping.service';
import { ShippingController } from './controllers/shipping.controller';

@Module({
  controllers: [ShippingController],
  providers: [ShippingService],
})
export class ShippingModule {}
