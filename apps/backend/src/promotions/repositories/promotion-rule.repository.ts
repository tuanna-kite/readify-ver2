import { Injectable } from '@nestjs/common';
import { FindManyOptions, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { BaseRepository } from '../../common/repositories/base.repository';
import { PromotionRule } from '../entities/promotion-rule.entity';
import { PaginationService } from '../../common/services/pagination.service';

@Injectable()
export class PromotionRuleRepository extends BaseRepository<PromotionRule> {
  constructor(
    @InjectRepository(PromotionRule)
    repository: Repository<PromotionRule>,
    paginationService: PaginationService,
  ) {
    super(repository, paginationService, 'PromotionRule');
  }

  /**
   * Find rules for a promotion
   */
  async findByPromotionId(
    promotionId: string,
    options: FindManyOptions<PromotionRule>,
  ): Promise<PromotionRule[]> {
    return this.repository.find({
      where: { promotion: { id: promotionId } },
      ...options,
    });
  }
}
