import { BaseRepository } from '../../common/repositories/base.repository';
import { Promotion } from '../entities/promotion.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOneOptions, Repository } from 'typeorm';
import { PaginationService } from '../../common/services/pagination.service';
import { EPromotionStatus } from '../enums/promotion-status.enum';
import { NotFoundException } from '@nestjs/common';

export class PromotionRepository extends BaseRepository<Promotion> {
  constructor(
    @InjectRepository(Promotion)
    repository: Repository<Promotion>,
    paginationService: PaginationService,
  ) {
    super(repository, paginationService, 'Promotion');
  }

  /**
   * Find an active promotion by code
   */
  async findByCode(
    code: string,
    options?: FindOneOptions<Promotion>,
  ): Promise<Promotion | null> {
    return this.repository.findOne({
      where: { code, status: EPromotionStatus.ACTIVE },
      ...options,
    });
  }

  /**
   * Find an active promotion by code and throw error if not exists
   */
  async findByCodeOrFail(
    code: string,
    options?: FindOneOptions<Promotion>,
  ): Promise<Promotion> {
    const promotion = await this.repository.findOne({
      where: { code, status: EPromotionStatus.ACTIVE },
      ...options,
    });

    if (!promotion) {
      throw new NotFoundException('Promotion not found');
    }

    return promotion;
  }

  /**
   * Find active promotions for products
   */
  async findActiveForProduct(productIds: string[]): Promise<Promotion[]> {
    const now = new Date();

    return this.repository
      .createQueryBuilder('promotion')
      .leftJoin('promotion.products', 'product')
      .leftJoin('promotion.categories', 'category')
      .where('(promotion.validFrom IS NULL OR promotion.validFrom <= :now)', {
        now,
      })
      .andWhere('(promotion.validTo IS NULL OR promotion.validTo >= :now)', {
        now,
      })
      .andWhere('promotion.status = :status', { status: 'ACTIVE' })
      .andWhere(
        '(promotion.usageLimit IS NULL OR promotion.usageCount < promotion.usageLimit)',
      )
      .andWhere(
        '(product.id IN (...:productIds) OR category.id IN (SELECT categoryId FROM product_categories_category WHERE productId IN (...:productIds)))',
        { productIds },
      )
      .groupBy('promotion.id')
      .having(
        '(promotion.minimumOrderAmount IS NULL OR SUM(product.price) >= promotion.minimumOrderAmount)',
      )
      .getMany();
  }

  /**
   * Find active global promotions (not specific to products or categories)
   */
  async findActiveGlobalPromotions(): Promise<Promotion[]> {
    const now = new Date();

    return this.repository
      .createQueryBuilder('promotion')
      .leftJoinAndSelect('promotion.rules', 'rule')
      .where('(promotion.validFrom IS NULL OR promotion.validFrom <= :now)', {
        now,
      })
      .andWhere('(promotion.validTo IS NULL OR promotion.validTo >= :now)', {
        now,
      })
      .andWhere('promotion.status = :status', { status: 'ACTIVE' })
      .andWhere(
        '(promotion.usageLimit IS NULL OR promotion.usageCount < promotion.usageLimit)',
      )
      .andWhere(
        'NOT EXISTS (SELECT 1 FROM promotion_products WHERE promotionId = promotion.id)',
      )
      .andWhere(
        'NOT EXISTS (SELECT 1 FROM promotion_categories WHERE promotionId = promotion.id)',
      )
      .getMany();
  }
}
