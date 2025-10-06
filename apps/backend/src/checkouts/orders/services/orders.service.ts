import { Injectable } from '@nestjs/common';
import { EntityManager, IsNull, Not, Repository } from 'typeorm';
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
import { PaymentService } from '../../payments/payment.service';
import { EPaymentProvider } from '../../payments/constants/payment-method.enum';
import { UpdateOrderDto } from '../dtos/update-order.dto';
import { EOrderStatus } from '../enums/order-status.enum';
import { PromotionUsageLog } from '../../../promotions/entities/promotion-usage-log.entity';
import { Promotion } from '../../../promotions/entities/promotion.entity';
import { EPromotionType } from '../../../promotions/enums/promotion-type.enum';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private readonly ordersRepository: Repository<Order>,
    private readonly entityManager: EntityManager,
    private readonly paginationService: PaginationService,
    private readonly paymentService: PaymentService,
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
      const promotionUsageLogRepository =
        queryRunner.manager.getRepository(PromotionUsageLog);
      const promotionRepository = queryRunner.manager.getRepository(Promotion);
      const lastOrder = await orderRepository.findOne({
        where: {
          lastDigits: Not(IsNull()),
        },
        order: {
          createdAt: 'DESC',
        },
      });
      const order = await orderRepository.save(
        orderRepository.create({
          userId: user.id,
          note: createOrderDto.note,
          lastDigits: `${
            lastOrder?.lastDigits ? Number(lastOrder.lastDigits) + 1 : 1
          }`.padStart(8, '0'),
        }),
      );
      const orderItems: Array<OrderItem> = [];
      let totalAmount = 0;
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
        totalAmount += product.price;
      }
      if (createOrderDto?.promotionIds) {
        let totalDiscount = 0;
        order.promotionUsageLogs = [];
        for (const promotionId of createOrderDto.promotionIds) {
          const promotion = await promotionRepository.findOne({
            where: {
              id: promotionId,
            },
          });
          if (!promotion) {
            throw new Error('Promotion not found');
          }
          const promotionUsageLog = await promotionUsageLogRepository.save(
            await promotionUsageLogRepository.save(
              promotionUsageLogRepository.create({
                orderId: order.id,
                userId: user.id,
                discountAmount: promotion.discountAmount(totalAmount),
                promotionId: promotionId,
              }),
            ),
          );
          totalDiscount += promotionUsageLog.discountAmount;
          order.promotionUsageLogs.push(promotionUsageLog);
          promotion.usageCount += 1;
          await promotionRepository.save(promotion);
        }
        totalAmount -= totalDiscount;
      }
      const payment = await this.paymentService.create(
        EPaymentProvider.MANUAL,
        {
          orderId: order.id,
          orderCode: order.code,
          amount: totalAmount,
          currency: 'VND',
          orderInfo: `Order ${order.code}`,
        },
        queryRunner,
      );
      await queryRunner.commitTransaction();
      order.items = orderItems;
      order.payment = payment;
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
      .leftJoinAndSelect('order.user', 'user')
      .leftJoinAndSelect('order.payment', 'payment')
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

  // Admin: get order by id without user restriction
  async getOrderByIdAdmin(id: string) {
    const order = await this.ordersRepository
      .createQueryBuilder('order')
      .leftJoinAndSelect('order.items', 'items')
      .leftJoinAndSelect('order.user', 'user')
      .leftJoinAndSelect('order.payment', 'payment')
      .leftJoinAndMapOne(
        'items.product',
        Product,
        'product',
        'product.id = items.referenceId AND items.type = :type',
        { type: EOrderItemType.PRODUCT },
      )
      .where('order.id = :id', { id })
      .getOne();
    if (!order) {
      throw new Error('Order not found');
    }
    return order;
  }

  // Admin: update order without user restriction
  async updateOrderAdmin(id: string, updateOrderDto: UpdateOrderDto) {
    const order = await this.ordersRepository.findOne({ 
      where: { id },
      relations: ['user', 'payment', 'items']
    });
    if (!order) {
      throw new Error('Order not found');
    }
    const updatedOrder = await this.ordersRepository.save({
      ...order,
      ...updateOrderDto,
    });
    
    // Return updated order with relations
    return this.getOrderByIdAdmin(id);
  }

  async getOrder(id: string, user: User) {
    const order = await this.ordersRepository
      .createQueryBuilder('order')
      .leftJoinAndSelect('order.items', 'items')
      .leftJoinAndSelect('order.payment', 'payment')
      .leftJoinAndMapOne(
        'items.product',
        Product,
        'product',
        'product.id = items.referenceId AND items.type = :type',
        { type: EOrderItemType.PRODUCT },
      )
      .where('order.id = :id', { id })
      .andWhere('order.userId = :userId', { userId: user.id })
      .getOne();
    if (!order) {
      throw new Error('Order not found');
    }
    return order;
  }

  async updateOrder(id: string, user: User, updateOrderDto: UpdateOrderDto) {
    const order = await this.ordersRepository.findOne({
      where: {
        id,
        userId: user.id,
      },
    });
    if (!order) {
      throw new Error('Order not found');
    }
    if (updateOrderDto?.status && order.status !== EOrderStatus.PENDING) {
      throw new Error('Order status cannot be updated');
    }
    const updatedOrder = await this.ordersRepository.save({
      ...order,
      ...updateOrderDto,
    });
    return updatedOrder;
  }
}
