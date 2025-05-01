import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Order } from '../entities/order.entity';
import { OrderItem } from '../entities/order-item.entity';
import { Product } from '../../../catalogs/products/entities/product.entity';
import { PaginationService } from 'src/common/services/pagination.service';
import { Request } from 'express';
import { EOrderItemType } from '../enums/order-item.type.enum';
import { ListOrderItemDto } from '../dtos/list-order-item.dto';

@Injectable()
export class OrderItemService {
  constructor(
    @InjectRepository(OrderItem)
    private readonly orderItemRepository: Repository<OrderItem>,
    private readonly paginationService: PaginationService,
  ) {}

  async listWithPage(queryDto: ListOrderItemDto = {}, request: Request) {
    const page = queryDto.page || 1;
    const limit = queryDto.limit || 10;
    const queryBuilder =
      this.orderItemRepository.createQueryBuilder('order_item');

    queryBuilder
      .leftJoin('order_item.order', 'order', 'order.userId = :userId', {
        userId: queryDto.userId,
      })
      .leftJoinAndMapOne(
        'order_item.product',
        Product,
        'product',
        'product.id = order_item.referenceId AND order_item.type = :type',
        { type: EOrderItemType.PRODUCT },
      );

    queryBuilder.skip((page - 1) * limit).take(limit);

    const [items, total] = await queryBuilder.getManyAndCount();
    return this.paginationService.createPaginatedResult<OrderItem>(
      items,
      total,
      page,
      limit,
      request,
    );
  }
}
