import { Module } from '@nestjs/common';
import { CheckoutProcessService } from './services/checkout-process.service';
import { CheckoutProcessController } from './controllers/checkout-process.controller';

@Module({
  controllers: [CheckoutProcessController],
  providers: [CheckoutProcessService],
})
export class CheckoutProcessModule {}
