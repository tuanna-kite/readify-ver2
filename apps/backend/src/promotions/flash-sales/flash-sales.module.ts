import { Module } from '@nestjs/common';
import { FlashSalesService } from './providers/flash-sales.service';
import { FlashSalesController } from './flash-sales.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FlashSale } from './flash-sale.entity';

@Module({
  controllers: [FlashSalesController],
  providers: [FlashSalesService],
  imports: [TypeOrmModule.forFeature([FlashSale])],
})
export class FlashSalesModule {}
