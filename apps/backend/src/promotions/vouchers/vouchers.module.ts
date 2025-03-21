import { Module } from '@nestjs/common';
import { VouchersService } from './providers/vouchers.service';
import { VouchersController } from './vouchers.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Voucher } from './voucher.entity';

@Module({
  controllers: [VouchersController],
  providers: [VouchersService],
  imports: [TypeOrmModule.forFeature([Voucher])],
})
export class VouchersModule {}
