import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Promotion } from './entites/promotion.entity';
import { PromotionTarget } from './entites/promotion-target.entity';
import { PromotionUsage } from './entites/promotion-usage.entity';
import { PromotionsController } from './controllers/promotions.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([Promotion, PromotionTarget, PromotionUsage]),
  ],
  controllers: [PromotionsController],
})
export class PromotionsModule {}
