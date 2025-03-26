import { BaseRepository } from '../../common/repositories/base.repository';
import { PromotionUsageLog } from '../entities/promotion-usage-log.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, Repository } from 'typeorm';
import { PaginationService } from '../../common/services/pagination.service';

export class PromotionUsageLogRepository extends BaseRepository<PromotionUsageLog> {
  constructor(
    @InjectRepository(PromotionUsageLog)
    repository: Repository<PromotionUsageLog>,
    paginationService: PaginationService,
  ) {
    super(repository, paginationService, 'PromotionUsageLog');
  }

  /**
   * Record usage of a promotion
   */
  async logUsage(
    promotionId: string,
    userId: string,
    orderId: string,
    discountAmount: number,
  ): Promise<PromotionUsageLog> {
    return this.createOne({
      promotion: { id: promotionId },
      userId,
      orderId,
      discountAmount,
    });
  }

  /**
   * Get user's usage count of a promotion
   */
  async getUserUsageCount(
    promotionId: string,
    userId: string,
  ): Promise<number> {
    return this.repository.count({
      where: {
        promotion: { id: promotionId },
        userId,
      },
    });
  }

  /**
   * Get promotion usage within date range
   */
  async getUsageInDateRange(
    promotionId: string,
    startDate: Date,
    endDate: Date,
  ): Promise<PromotionUsageLog[]> {
    return this.repository.find({
      where: {
        promotion: { id: promotionId },
        createdAt: Between(startDate, endDate),
      },
      order: {
        createdAt: 'DESC',
      },
    });
  }
}
