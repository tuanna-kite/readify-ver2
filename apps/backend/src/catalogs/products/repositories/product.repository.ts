import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindManyOptions, Repository } from 'typeorm';
import { Product } from '../entities/product.entity';
import { PaginationService } from '../../../common/services/pagination.service';
import { CatalogRepository } from '../../core/repositories/catalog.repository';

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
      select: ['file']
    });
  }
}
