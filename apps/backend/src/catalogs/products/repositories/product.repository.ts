import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindManyOptions, Repository } from 'typeorm';
import { Product } from '../entities/product.entity';
import { PaginationService } from '../../../common/services/pagination.service';
import { CatalogRepository } from '../../core/repositories/catalog.repository';
import { OrderItem } from '../../../checkouts/orders/entities/order-item.entity';
import { EOrderItemType } from '../../../checkouts/orders/enums/order-item.type.enum';
import { EOrderStatus } from '../../../checkouts/orders/enums/order-status.enum';

@Injectable()
export class ProductRepository extends CatalogRepository<Product> {
  constructor(
    @InjectRepository(Product)
    repository: Repository<Product>,
    paginationService: PaginationService,
  ) {
    super(repository, paginationService, 'Product');
  }

  /**
   * Find products by author ID
   */
  async findByAuthor(
    authorId: string,
    options?: FindManyOptions<Product>,
  ): Promise<Product[]> {
    return this.repository.find({
      where: { author: { id: authorId } },
      ...options,
    });
  }

  /**
   * Find products by category ID
   */
  async findByCategory(
    categoryId: string,
    options?: FindManyOptions<Product>,
  ): Promise<Product[]> {
    return this.repository.find({
      where: { categories: { id: categoryId } },
      order: {createdAt: 'ASC'},
      ...options,
    });
  }

  /**
   * Find products by tag ID
   */
  async findByTag(
    tagId: string,
    options?: FindManyOptions<Product>,
  ): Promise<Product[]> {
    return this.repository.find({
      where: { tags: { id: tagId } },
      ...options,
    });
  }

  /**
   * Find products by series ID
   */
  async findBySeries(
    seriesId: string,
    options?: FindManyOptions<Product>,
  ): Promise<Product[]> {
    return this.repository.find({
      where: { series: { id: seriesId } },
      ...options,
    });
  }

  /**
   * Read content
   */
  async readContentEbook(productId: string): Promise<Product | null> {
    return this.repository.findOne({
      where: { id: productId },
      select: ['file'],
    });
  }

  async checkBuyer(productId: string, buyerId: string): Promise<boolean> {
    const orderItemRepository =
      this.repository.manager.getRepository(OrderItem);
    const orderItem = await orderItemRepository.findOne({
      where: {
        referenceId: productId,
        type: EOrderItemType.PRODUCT,
        order: { userId: buyerId, status: EOrderStatus.COMPLETED },
      },
    });
    return !!orderItem;
  }
}
