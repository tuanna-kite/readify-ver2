import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, In, Repository } from 'typeorm';
import { PaginationService } from '../../../common/services/pagination.service';
import { BaseRepository } from '../../../common/repositories/base.repository';
import { CartItem } from '../entities/card-item.entity';
import { FindManyOptions } from 'typeorm/find-options/FindManyOptions';
import { Type } from '@nestjs/common';
import { Product } from '../../../catalogs/products/entities/product.entity';
import { Series } from '../../../catalogs/series/entities/series.entity';
import { Bundle } from '../../../catalogs/bundles/entities/bundle.entity';
import { ECartItemType } from '../enums/cart-item.type.enum';
import {
  IPaginationOptions,
  IPaginationResult,
} from '../../../common/interfaces/pagination-result.interface';
import { Request } from 'express';

export class CartItemRepository extends BaseRepository<CartItem> {
  constructor(
    @InjectRepository(CartItem)
    repository: Repository<CartItem>,
    paginationService: PaginationService,
    private readonly entityManager: EntityManager,
  ) {
    super(repository, paginationService, 'CartItem');
  }

  async findWithPagination(
    options: FindManyOptions<CartItem>,
    paginationOptions: IPaginationOptions = {},
    request?: Request,
  ): Promise<IPaginationResult<CartItem>> {
    const { page = 1, limit = 10 } = paginationOptions;

    // Apply pagination to find options
    const paginatedOptions: FindManyOptions<CartItem> = {
      ...options,
      skip: (page - 1) * limit, // Calculate offset based on page number
      take: limit, // Limit the number of items returned
    };

    // Execute query with count to get both items and total count
    const [result, count] =
      await this.repository.findAndCount(paginatedOptions);

    const items: Array<CartItem> = [];

    if (Array.isArray(options?.relations) && options?.relations.length) {
      const relationMap = new Map<string, Type>();

      for (const relation of options.relations) {
        switch (relation) {
          case ECartItemType.PRODUCT:
            relationMap.set('product', Product);
            break;
          case ECartItemType.BUNDLE:
            relationMap.set('bundle', Bundle);
            break;
          case ECartItemType.SERIES:
            relationMap.set('series', Series);
            break;
          default:
            throw new Error(`Relation ${relation} not supported`);
        }
      }

      const referenceIdMap: Record<string, Set<string>> = {};
      for (const item of result) {
        if (!referenceIdMap[item.type]) {
          referenceIdMap[item.type] = new Set();
        }
        referenceIdMap[item.type].add(item.referenceId);
      }

      const referenceData: Record<string, Record<string, any>> = {};

      for (const [type, ids] of Object.entries(referenceIdMap)) {
        const entityClass = relationMap.get(type);
        if (!entityClass) continue;

        const repository = this.entityManager.getRepository(entityClass);
        const data = await repository.findBy({ id: In(Array.from(ids)) });
        referenceData[type] = data.reduce((acc, curr) => {
          acc[curr.id] = curr;
          return acc;
        }, {});
      }

      for (const item of result) {
        const data = referenceData[item.type]?.[item.referenceId];
        if (data) {
          (item as any)[item.type] = data;
        }
        items.push(item);
      }
    }

    // Create and return the paginated result with metadata and optional links
    return this.paginationService.createPaginatedResult(
      items,
      count,
      page,
      limit,
      request,
    );
  }
}
