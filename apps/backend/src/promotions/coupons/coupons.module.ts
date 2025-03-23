import { Module } from '@nestjs/common';
import { CouponsService } from './providers/coupons.service';
import { CouponsController } from './coupons.controller';
import { Coupon } from './coupon.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  controllers: [CouponsController],
  providers: [CouponsService],
  imports: [TypeOrmModule.forFeature([Coupon])],
})
export class CouponsModule {}
