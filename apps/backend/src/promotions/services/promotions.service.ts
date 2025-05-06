import {
  BadRequestException,
  ConflictException,
  Injectable,
} from '@nestjs/common';
import { PromotionRepository } from '../repositories/promotion.repository';
import { PromotionRuleRepository } from '../repositories/promotion-rule.repository';
import { PromotionUsageLogRepository } from '../repositories/promotion-usage-log.repository';
import {
  DataSource,
  FindManyOptions,
  FindOneOptions,
  FindOptionsSelect,
  FindOptionsWhere,
  In,
  LessThanOrEqual,
  Like,
  MoreThanOrEqual,
} from 'typeorm';
import { CreatePromotionDto } from '../dto/create-promotion.dto';
import { Promotion } from '../entities/promotion.entity';
import { UpdatePromotionDto } from '../dto/update-promotion.dto';
import { FilterPromotionDto } from '../dto/filter-promotion.dto';
import { ApplyPromotionDto } from '../dto/apply-promotion.dto';
import { PromotionUsageLog } from '../entities/promotion-usage-log.entity';
import { BaseEntityService } from '../../common/services/base-entity.service';
import { EPromotionStatus } from '../enums/promotion-status.enum';
import { Product } from '../../catalogs/products/entities/product.entity';
import { Category } from '../../catalogs/categories/entities/category.entity';
import { PromotionRule } from '../entities/promotion-rule.entity';
import { EPromotionType } from '../enums/promotion-type.enum';

@Injectable()
export class PromotionsService extends BaseEntityService<
  Promotion,
  CreatePromotionDto,
  UpdatePromotionDto,
  FilterPromotionDto,
  PromotionRepository
> {
  constructor(
    private readonly promotionRepository: PromotionRepository,
    private readonly ruleRepository: PromotionRuleRepository,
    private readonly usageLogRepository: PromotionUsageLogRepository,
    private readonly dataSource: DataSource,
  ) {
    super(promotionRepository, 'Promotion');
  }

  /**
   * Create a new promotion
   */
  override async createOne(createDto: CreatePromotionDto): Promise<Promotion> {
    const existingPromotion = await this.findByCode(createDto.code);
    if (existingPromotion) {
      throw new ConflictException(
        `Promotion with code ${createDto.code} already exists`,
      );
    }

    // Create promotion with transaction to handle related entities
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const promotion = queryRunner.manager.create(Promotion, {
        name: createDto.name,
        code: createDto.code,
        description: createDto.description,
        type: createDto.type,
        value: createDto.value,
        validFrom: createDto.validFrom,
        validTo: createDto.validTo,
        usageLimit: createDto.usageLimit,
        minimumCartAmount: createDto.minimumOrderAmount,
        status: createDto.status ?? EPromotionStatus.ACTIVE,
        isForNewCustomers: createDto.isForNewCustomers ?? false,
        isCombinable: createDto.isCombinable || false,
      });

      // Save promotion
      const savedPromotion = await queryRunner.manager.save(promotion);

      // Handle product relationships if provided
      if (createDto.productIds && createDto.productIds.length > 0) {
        const products = await queryRunner.manager.find(Product, {
          where: { id: In(createDto.productIds) },
        });

        if (products.length !== createDto.productIds.length) {
          throw new BadRequestException('One or more product IDs are invalid');
        }
        savedPromotion.products = products;
        await queryRunner.manager.save(savedPromotion);
      }

      // Handle category relationships if provided
      if (createDto.categoryIds && createDto.categoryIds.length > 0) {
        const categories = await queryRunner.manager.find(Category, {
          where: { id: In(createDto.categoryIds) },
        });

        if (categories.length !== createDto.categoryIds.length) {
          throw new BadRequestException('One or more category IDs are invalid');
        }

        savedPromotion.categories = categories;
        await queryRunner.manager.save(savedPromotion);
      }

      // Create rules if provided
      if (createDto.rules && createDto.rules.length > 0) {
        for (const ruleDto of createDto.rules) {
          const rule = queryRunner.manager.create(PromotionRule, {
            promotion: savedPromotion,
            type: ruleDto.type,
            operator: ruleDto.operator,
            value: ruleDto.value,
          });

          await queryRunner.manager.save(rule);
        }
      }

      // Commit to create
      await queryRunner.commitTransaction();

      // Return promotion with relations created
      return this.findById(savedPromotion.id);
    } catch (err) {
      await queryRunner.rollbackTransaction();
      throw err;
    } finally {
      await queryRunner.release();
    }
  }

  /**
   * Update a new promotion
   */
  override async updateOne(
    id: string,
    updateDto: UpdatePromotionDto,
  ): Promise<Promotion> {
    const promotion = await this.findById(id);

    // Check if update code and if it already exists
    if (updateDto.code && updateDto.code !== promotion.code) {
      const existingPromotion = await this.findByCode(promotion.code);
      if (existingPromotion) {
        throw new ConflictException(
          `Promotion with code ${updateDto.code} already exists`,
        );
      }
    }

    // Update promotion with transaction to handle related entities
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // Update basic fields
      const updateData: Partial<Promotion> = {};

      if (updateDto.name !== undefined) updateData.name = updateDto.name;
      if (updateDto.code !== undefined) updateData.code = updateDto.code;
      if (updateDto.description !== undefined)
        updateData.description = updateDto.description;
      if (updateDto.type !== undefined) updateData.type = updateDto.type;
      if (updateDto.value !== undefined) updateData.value = updateDto.value;
      if (updateDto.validFrom !== undefined)
        updateData.validFrom = updateDto.validFrom;
      if (updateDto.validTo !== undefined)
        updateData.validTo = updateDto.validTo;
      if (updateDto.usageLimit !== undefined)
        updateData.usageLimit = updateDto.usageLimit;
      if (updateDto.minimumOrderAmount !== undefined)
        updateData.minimumOrderAmount = updateDto.minimumOrderAmount;
      if (updateDto.status !== undefined) updateData.status = updateDto.status;
      if (updateDto.isForNewCustomers !== undefined)
        updateData.isForNewCustomers = updateDto.isForNewCustomers;
      if (updateDto.isCombinable !== undefined)
        updateData.isCombinable = updateDto.isCombinable;

      // Update the promotion
      if (Object.keys(updateData).length > 0) {
        await queryRunner.manager.update(Promotion, id, updateData);
      }

      // Handle product relationships if provided
      if (updateDto.productIds !== undefined) {
        // Remove existing product relations
        await queryRunner.manager
          .createQueryBuilder()
          .delete()
          .from('promotion_products')
          .where('promotionId = :id', { id })
          .execute();

        if (updateDto.productIds.length > 0) {
          const products = await queryRunner.manager.find(Product, {
            where: { id: In(updateDto.productIds) },
          });

          if (products.length !== updateDto.productIds.length) {
            throw new BadRequestException(
              'One or more product IDs are invalid',
            );
          }

          // Get the promotion entity
          const promotionEntity = await queryRunner.manager.findOne(Promotion, {
            where: { id },
          });

          // Add new product relations
          promotionEntity!.products = products;
          await queryRunner.manager.save(promotionEntity);
        }
      }

      // Handle rules if provided
      if (updateDto.rules !== undefined) {
        if (updateDto.replaceRules) {
          // Delete existing rules if replacing
          await queryRunner.manager.delete('PromotionRule', {
            promotion: { id },
          });
        }

        // Create new rules
        for (const ruleDto of updateDto.rules) {
          const rule = queryRunner.manager.create('PromotionRule', {
            promotion: { id },
            type: ruleDto.type,
            operator: ruleDto.operator,
            value: ruleDto.value,
          });

          await queryRunner.manager.save(rule);
        }
      }

      await queryRunner.commitTransaction();

      // Return full promotion with relations
      return this.findById(id);
    } catch (err) {
      await queryRunner.rollbackTransaction();
      throw err;
    } finally {
      await queryRunner.release();
    }
  }

  /**
   * Get promotion by code
   */
  async findByCode(
    code: string,
    options?: FindOneOptions<Promotion>,
  ): Promise<Promotion> {
    const findOptions = this.createFindOneOptions(options);
    return await this.promotionRepository.findByCodeOrFail(code, findOptions);
  }

  /**
   * TODO: Apply a promotion to a cart
   */
  async applyPromotion(dto: ApplyPromotionDto): Promise<{
    discount: number;
    discountedTotal: number;
    originalTotal: number;
  }> {
    const promotion = await this.findByCode(dto.code);
    if (!promotion.isValid()) {
      throw new BadRequestException('This promotion is not currently valid');
    }

    // TODO: Calculate cart total
    const originalTotal = 0;

    // Check minimum cart amount if set
    if (
      promotion.minimumOrderAmount &&
      originalTotal < promotion.minimumOrderAmount
    ) {
      throw new BadRequestException(
        `Cart total must be at least ${promotion.minimumOrderAmount} to use this promotion`,
      );
    }

    // If user provided, check usage limit per user
    if (dto.userId && promotion.usageLimit) {
      const userUsageCount = await this.usageLogRepository.getUserUsageCount(
        promotion.id,
        dto.userId,
      );

      if (userUsageCount >= promotion.usageLimit) {
        throw new BadRequestException(
          `You have reached the maximum usage limit for this promotion`,
        );
      }
    }

    // Check product and category restrictions
    const hasProductRestrictions =
      promotion.products && promotion.products.length > 0;
    const hasCategoryRestrictions =
      promotion.categories && promotion.categories.length > 0;

    if (hasProductRestrictions || hasCategoryRestrictions) {
      // To fully implement this logic, we would need to fetch products with their categories
      // For simplicity, we'll assume the products are valid for the promotion
      // In a real implementation, you would verify each cart item against the promotion's
      // product and category restrictions
    }

    let discount = 0;
    switch (promotion.type) {
      case EPromotionType.PERCENTAGE:
        discount = originalTotal * (promotion.value / 100);
        break;

      case EPromotionType.FIXED_AMOUNT:
        discount = Math.min(originalTotal, promotion.value);
        break;

      case EPromotionType.FREE_SHIPPING:
        // TODO: This would require shipping cost info in the cart
        discount = 0; // Placeholder
        break;

      case EPromotionType.BUY_X_GET_Y:
        // TODO: This would require more complex logic based on the specific items
        // and quantities in the cart
        discount = 0; // Placeholder
        break;

      case EPromotionType.BUNDLE:
        // TODO: This would require checking if all bundle items are in the cart
        discount = 0; // Placeholder
        break;

      default:
        discount = 0;
    }

    discount = Math.round(discount);
    const discountedTotal = originalTotal - discount;

    return {
      discount,
      discountedTotal,
      originalTotal,
    };
  }

  /**
   * Log usage of a promotion
   */
  async logPromotionUsage(
    promotionId: string,
    userId: string,
    orderId: string,
    discountAmount: number,
  ): Promise<void> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // Create usage log
      const usageLog = queryRunner.manager.create(PromotionUsageLog, {
        promotion: { id: promotionId },
        userId,
        orderId,
        discountAmount,
      });

      await queryRunner.manager.save(usageLog);

      // Increment usage count
      await queryRunner.manager.increment(
        Promotion,
        { id: promotionId },
        'usageCount',
        1,
      );

      await queryRunner.commitTransaction();
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  /**
   * Get usage logs for a promotion
   */
  async getUsageLogs(
    promotionId: string,
    startDate?: Date,
    endDate?: Date,
  ): Promise<PromotionUsageLog[]> {
    // Ensure promotion exists
    await this.findById(promotionId);

    if (startDate && endDate) {
      return this.usageLogRepository.getUsageInDateRange(
        promotionId,
        startDate,
        endDate,
      );
    }

    return this.usageLogRepository.findAll({
      where: { promotion: { id: promotionId } },
      order: { createdAt: 'DESC' },
    });
  }

  /**
   * Get active promotions for a specific product
   */
  async getActivePromotionsForProduct(
    productIds: string[],
  ): Promise<Promotion[]> {
    return this.promotionRepository.findActiveForProduct(productIds);
  }

  /**
   * Get global promotions (not tied to specific products or categories)
   */
  async getGlobalPromotions(): Promise<Promotion[]> {
    return this.promotionRepository.findActiveGlobalPromotions();
  }

  /**
   * Create Search Options
   */
  protected override createSearchOptions(
    searchTerm: string,
  ): FindManyOptions<Promotion> {
    return {
      relations: this.getRelations(),
      // Default implementation searches only in name
      where: {
        name: Like(`%${searchTerm}%`),
      } as FindOptionsWhere<Promotion>,
    };
  }
  /**
   * Create customize filter options
   */
  protected override customizeFilterOptions(
    options: FindManyOptions<Promotion>,
    filterDto: FilterPromotionDto,
  ): FindManyOptions<Promotion> {
    const where: FindOptionsWhere<Promotion> = {};

    if (filterDto?.code) {
      where.code = filterDto.code;
    }

    if (filterDto?.search) {
      where.name = Like(`%${filterDto.search}%`);
    }

    if (filterDto?.status) {
      where.status = filterDto.status;
    }

    if (filterDto?.type) {
      where.type = filterDto.type;
    }

    if (filterDto?.isActive) {
      const now = new Date();
      where.status = EPromotionStatus.ACTIVE;
      where.validFrom = LessThanOrEqual(now);
      where.validTo = MoreThanOrEqual(now);
    }

    if (filterDto?.isCombinable !== undefined) {
      where.isCombinable = filterDto.isCombinable;
    }

    return {
      ...options,
      where: {
        ...options.where,
        ...where,
      },
    };
  }

  override async findAll(filterDto?: FilterPromotionDto): Promise<Promotion[]> {
    const options = this.createFindOptions(filterDto);
    // Handle special filters that can't be directly applied to where clause
    let promotions = await this.repository.findAll(options);
    // Filter by product if needed
    if (filterDto?.productId) {
      promotions = promotions.filter((promotion) =>
        (promotion.products ?? []).some(
          (product) => product.id === filterDto.productId,
        ),
      );
    }

    // Filter by category if needed
    if (filterDto?.categoryId) {
      promotions = promotions.filter((promotion) =>
        (promotion.categories ?? []).some(
          (category) => category.id === filterDto.categoryId,
        ),
      );
    }

    // Filter by valid on date if needed
    if (filterDto?.validOnDate) {
      const targetDate = new Date(filterDto.validOnDate);

      promotions = promotions.filter((promotion) => {
        const validFrom = promotion.validFrom
          ? new Date(promotion.validFrom)
          : null;
        const validTo = promotion.validTo ? new Date(promotion.validTo) : null;

        // Check if promotion is valid on target date
        return (
          (!validFrom || validFrom <= targetDate) &&
          (!validTo || validTo >= targetDate)
        );
      });
    }

    return promotions;
  }

  protected override getSelect(): FindOptionsSelect<Promotion> | undefined {
    return undefined;
  }

  /**
   * Get Relations
   */
  protected override getRelations(): string[] {
    return ['products', 'categories', 'rules'];
  }
}
