import { Injectable } from '@nestjs/common';
import { EntityManager, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Order } from '../entities/order.entity';
import User from '../../../identity/users/user.entity';
import { OrderItem } from '../entities/order-item.entity';
import { CartItem } from '../../../interactions/carts/entities/card-item.entity';
import { CreateOrderDto } from '../dtos/create-order.dto';
import { Product } from '../../../catalogs/products/entities/product.entity';
import { ECartItemType } from '../../../interactions/carts/enums/cart-item.type.enum';
import { PaginationService } from 'src/common/services/pagination.service';
import { Request } from 'express';
import { ListOrderDto } from '../dtos/list-order.dto';
import { EOrderItemType } from '../enums/order-item.type.enum';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private readonly ordersRepository: Repository<Order>,
    private readonly entityManager: EntityManager,
    private readonly paginationService: PaginationService,
  ) {}

  async createOrder(
    createOrderDto: CreateOrderDto,
    user: Omit<User, 'password'>,
  ) {
    const queryRunner = this.entityManager.connection.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {
      const orderRepository = queryRunner.manager.getRepository(Order);
      const orderItemRepository = queryRunner.manager.getRepository(OrderItem);
      const cartItemRepository = queryRunner.manager.getRepository(CartItem);
      const productRepository = queryRunner.manager.getRepository(Product);
      const order = await orderRepository.save(
        orderRepository.create({
          userId: user.id,
          note: createOrderDto.note,
        }),
      );
      const orderItems: Array<OrderItem> = [];
      for (const item of createOrderDto.items) {
        const product = await productRepository.findOne({
          where: {
            id: item.referenceId,
          },
        });
        if (!product) {
          throw new Error('Product not found');
        }
        const orderItem = await orderItemRepository.save(
          orderItemRepository.create({
            orderId: order.id,
            referenceId: item.referenceId,
            type: item.type,
            price: product.price,
          }),
        );
        orderItems.push(orderItem);
        if (createOrderDto?.isCart) {
          const cartItem = await cartItemRepository.findOne({
            where: {
              referenceId: item.referenceId,
              userId: user.id,
              type: item.type as unknown as ECartItemType,
            },
          });
          if (cartItem) {
            await cartItemRepository.remove(cartItem);
          }
        }
      }
      await queryRunner.commitTransaction();
      order.items = orderItems;
      return order;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async listWithPage(queryDto: ListOrderDto = {}, request: Request) {
    const page = queryDto.page || 1;
    const limit = queryDto.limit || 10;
    const queryBuilder = this.ordersRepository.createQueryBuilder('order');
    queryBuilder
      .leftJoinAndSelect('order.items', 'items')
      .leftJoinAndMapOne(
        'items.product',
        Product,
        'product',
        'product.id = items.referenceId AND items.type = :type',
        { type: EOrderItemType.PRODUCT },
      );

    if (queryDto?.userId) {
      queryBuilder.andWhere('order.userId = :userId', {
        userId: queryDto.userId,
      });
    }
    if (queryDto?.status) {
      queryBuilder.andWhere('order.status = :status', {
        status: queryDto.status,
      });
    }
    if (queryDto?.startDate) {
      queryBuilder.andWhere('order.createdAt >= :startDate', {
        startDate: queryDto.startDate,
      });
    }
    if (queryDto?.endDate) {
      queryBuilder.andWhere('order.createdAt <= :endDate', {
        endDate: queryDto.endDate,
      });
    }
    if (queryDto?.sortBy) {
      queryBuilder.orderBy(`order.${queryDto.sortBy}`, queryDto.sortOrder);
    } else {
      queryBuilder.orderBy('order.createdAt', 'DESC');
    }
    queryBuilder.skip((page - 1) * limit).take(limit);

    const [items, total] = await queryBuilder.getManyAndCount();
    return this.paginationService.createPaginatedResult<Order>(
      items,
      total,
      page,
      limit,
      request,
    );
  }
}
