import { Module } from '@nestjs/common';
import { PaginationService } from '../common/services/pagination.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Promotion } from './entities/promotion.entity';
import { JwtModule } from '@nestjs/jwt';
import JwtConfig from '../configs/jwt.config';
import { PromotionRepository } from './repositories/promotion.repository';
import { PromotionRuleRepository } from './repositories/promotion-rule.repository';
import { PromotionUsageLogRepository } from './repositories/promotion-usage-log.repository';
import { PromotionsService } from './services/promotions.service';
import { PromotionCalculatorService } from './services/promotion-calculator.service';
import { PromotionsController } from './controllers/promotions.controller';
import { PromotionRule } from './entities/promotion-rule.entity';
import { PromotionUsageLog } from './entities/promotion-usage-log.entity';
import { UsersModule } from '../identity/users/users.module';

@Module({
  controllers: [PromotionsController],
  providers: [
    PromotionRepository,
    PromotionsService,
    PromotionRuleRepository,
    PaginationService,
    PromotionUsageLogRepository,
    PromotionCalculatorService,
  ],
  imports: [
    TypeOrmModule.forFeature([Promotion, PromotionRule, PromotionUsageLog]),
    JwtModule.registerAsync(JwtConfig.asProvider()),
    UsersModule,
  ],
  exports: [PromotionsService, PromotionCalculatorService],
})
export class PromotionsModule {}
