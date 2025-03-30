import { Module } from '@nestjs/common';
import { CheckoutProcessModule } from './checkout-process/checkout-process.module';
import { AddressModule } from './address/address.module';
import { ShippingModule } from './shipping/shipping.module';

@Module({
  imports: [CheckoutProcessModule, AddressModule, ShippingModule]
})
export class CheckoutsModule {}
