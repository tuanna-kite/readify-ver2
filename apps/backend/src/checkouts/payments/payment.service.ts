import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PaymentStrategyFactory } from './payment-strategy.factory';
import { EPaymentProvider } from './constants/payment-method.enum';
import { EntityManager, QueryRunner, Repository } from 'typeorm';
import { Payment } from './entities/payment.entity';
import { ICreatePaymentRequest } from './interfaces/payment-strategy.interface';
import { Order } from '../orders/entities/order.entity';
import { EOrderStatus } from '../orders/enums/order-status.enum';
import { EPaymentStatus } from './constants/payment-status.enum';
// import { ListOrderDto } from '../orders/dtos/list-order.dto';
import { Request } from 'express';
// import { Product } from '../../catalogs/products/entities/product.entity';
// import { EOrderItemType } from '../orders/enums/order-item.type.enum';
// import { OrderItem } from '../orders/entities/order-item.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { PaginationService } from '../../common/services/pagination.service';
import { ListPaymentDto } from './dtos/list-payment.dto';
import { IPaginationResult } from '../../common/interfaces/pagination-result.interface';
 

@Injectable()
export class PaymentService {
  constructor(
    @InjectRepository(Payment)
    private readonly paymentRepository: Repository<Payment>,
    private readonly factory: PaymentStrategyFactory,
    private readonly entityManager: EntityManager,
    private readonly paginationService: PaginationService,
  ) {}

  async create(
    provider: EPaymentProvider,
    data: ICreatePaymentRequest,
    queryRunner: QueryRunner,
  ) {
    const paymentRepository = queryRunner.manager.getRepository(Payment);
    const paymentStrategy = this.factory.getStrategy(provider);
    const result = await paymentStrategy.create(data);
    return paymentRepository.save(
      paymentRepository.create({
        orderId: data.orderId,
        provider,
        amount: data.amount,
        currency: data.currency,
        payUrl: result.payUrl,
        deeplink: result.deeplink,
        qrCodeUrl: result.qrCodeUrl,
        deeplinkMiniApp: result.deeplinkMiniApp,
      }),
    );
  }

  async handleIpn(provider: EPaymentProvider, data: any) {
    const paymentStrategy = this.factory.getStrategy(provider);
    const result = paymentStrategy.ipn<{
      amount: number;
      extraData: string;
      message: string;
      orderId: string;
      orderInfo: string;
      orderType: string;
      partnerCode: string;
      payType: string;
      requestId: string;
      responseTime: number;
      resultCode: number;
      transId: string;
      signature: string;
    }>(data);
    if (result.status === 'success' && result.data) {
      const queryRunner = this.entityManager.connection.createQueryRunner();
      await queryRunner.connect();
      await queryRunner.startTransaction();
      try {
        const orderRepository = queryRunner.manager.getRepository(Order);
        const paymentRepository = queryRunner.manager.getRepository(Payment);
        const order = await orderRepository.findOne({
          where: {
            lastDigits: result.data.orderId.split('_')[2],
          },
        });
        if (!order) {
          throw new Error('Order not found');
        }
        order.status = EOrderStatus.COMPLETED;
        await orderRepository.save(order);
        const payment = await paymentRepository.findOne({
          where: {
            orderId: order.id,
          },
        });
        if (!payment) {
          throw new Error('Payment not found');
        }
        payment.status = EPaymentStatus.COMPLETED;
        await paymentRepository.save(payment);

        await queryRunner.commitTransaction();
      } catch (error) {
        await queryRunner.rollbackTransaction();
        throw error;
      } finally {
        await queryRunner.release();
      }
    } else {
      throw new Error('Payment failed');
    }
  }

  async listWithPage(queryDto: ListPaymentDto = {}, request: Request) {
    const page = queryDto.page || 1;
    const limit = queryDto.limit || 10;
    const queryBuilder = this.paymentRepository.createQueryBuilder('payment');

    // Load order with user information
    queryBuilder.leftJoinAndSelect('payment.order', 'order');
    queryBuilder.leftJoinAndSelect('order.user', 'user');

    // If userId is provided, filter by user (for user-specific listing)
    // If not provided, show all payments (for admin listing)
    if (queryDto.userId) {
      queryBuilder.where('order.userId = :userId', {
        userId: queryDto.userId,
      });
    }

    // Add filters for admin
    if (queryDto.status) {
      queryBuilder.andWhere('payment.status = :status', { status: queryDto.status });
    }

    if (queryDto.provider) {
      queryBuilder.andWhere('payment.provider = :provider', { provider: queryDto.provider });
    }

    if (queryDto.orderId) {
      queryBuilder.andWhere('payment.orderId = :orderId', { orderId: queryDto.orderId });
    }

    queryBuilder.orderBy('payment.createdAt', 'DESC');
    queryBuilder.skip((page - 1) * limit).take(limit);

    const [items, total] = await queryBuilder.getManyAndCount();
    return this.paginationService.createPaginatedResult<Payment>(
      items,
      total,
      page,
      limit,
      request,
    );
  }

  async approveManual(paymentId: string) {
    const queryRunner = this.entityManager.connection.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {
      const paymentRepository = queryRunner.manager.getRepository(Payment);
      const orderRepository = queryRunner.manager.getRepository(Order);

      const payment = await paymentRepository.findOne({
        where: { id: paymentId },
      });
      if (!payment) {
        throw new Error('Payment not found');
      }

      const order = await orderRepository.findOne({
        where: { id: payment.orderId },
      });
      if (!order) {
        throw new Error('Order not found');
      }

      order.status = EOrderStatus.COMPLETED;
      payment.status = EPaymentStatus.COMPLETED;

      await orderRepository.save(order);
      await paymentRepository.save(payment);

      await queryRunner.commitTransaction();
      return payment;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  /**
   * Get payment by ID
   */
  async getPaymentById(paymentId: string): Promise<Payment> {
    const payment = await this.paymentRepository.findOne({
      where: { id: paymentId },
      relations: ['order', 'order.user'],
    });

    if (!payment) {
      throw new NotFoundException(`Payment with ID ${paymentId} not found`);
    }

    return payment;
  }

  /**
   * Reject payment
   */
  async rejectPayment(paymentId: string, reason?: string): Promise<Payment> {
    const queryRunner = this.entityManager.connection.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const paymentRepository = queryRunner.manager.getRepository(Payment);
      const orderRepository = queryRunner.manager.getRepository(Order);

      const payment = await paymentRepository.findOne({
        where: { id: paymentId },
      });

      if (!payment) {
        throw new NotFoundException(`Payment with ID ${paymentId} not found`);
      }

      if (payment.status === EPaymentStatus.COMPLETED) {
        throw new BadRequestException('Cannot reject a completed payment');
      }

      const order = await orderRepository.findOne({
        where: { id: payment.orderId },
      });

      if (!order) {
        throw new NotFoundException('Order not found');
      }

      // Update payment status
      payment.status = EPaymentStatus.FAILED;
      if (reason) {
        payment.metadata = { ...payment.metadata, rejectionReason: reason };
      }

      // Update order status
      order.status = EOrderStatus.CANCELLED;

      await paymentRepository.save(payment);
      await orderRepository.save(order);

      await queryRunner.commitTransaction();
      return payment;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  /**
   * Update payment status
   */
  async updatePaymentStatus(
    paymentId: string,
    status: EPaymentStatus,
    reason?: string,
  ): Promise<Payment> {
    const queryRunner = this.entityManager.connection.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const paymentRepository = queryRunner.manager.getRepository(Payment);
      const orderRepository = queryRunner.manager.getRepository(Order);

      const payment = await paymentRepository.findOne({
        where: { id: paymentId },
      });

      if (!payment) {
        throw new NotFoundException(`Payment with ID ${paymentId} not found`);
      }

      const order = await orderRepository.findOne({
        where: { id: payment.orderId },
      });

      if (!order) {
        throw new NotFoundException('Order not found');
      }

      // Update payment status
      payment.status = status;
      if (reason) {
        payment.metadata = { ...payment.metadata, statusChangeReason: reason };
      }

      // Update order status based on payment status
      if (status === EPaymentStatus.COMPLETED) {
        order.status = EOrderStatus.COMPLETED;
      } else if (status === EPaymentStatus.FAILED) {
        order.status = EOrderStatus.CANCELLED;
      }

      await paymentRepository.save(payment);
      await orderRepository.save(order);

      await queryRunner.commitTransaction();
      return payment;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  /**
   * Get payment statistics
   */
  async getPaymentStatistics(): Promise<{
    totalPayments: number;
    totalAmount: number;
    pendingPayments: number;
    approvedPayments: number;
    rejectedPayments: number;
    paymentsByStatus: Record<string, number>;
    paymentsByProvider: Record<string, number>;
  }> {
    const totalPayments = await this.paymentRepository.count();
    
    const totalAmountResult = await this.paymentRepository
      .createQueryBuilder('payment')
      .select('SUM(payment.amount)', 'total')
      .where('payment.status = :status', { status: EPaymentStatus.COMPLETED })
      .getRawOne();

    const totalAmount = parseFloat(totalAmountResult?.total || '0');

    const pendingPayments = await this.paymentRepository.count({
      where: { status: EPaymentStatus.PENDING },
    });

    const approvedPayments = await this.paymentRepository.count({
      where: { status: EPaymentStatus.COMPLETED },
    });

    const rejectedPayments = await this.paymentRepository.count({
      where: { status: EPaymentStatus.FAILED },
    });

    // Get payments by status
    const paymentsByStatusResult = await this.paymentRepository
      .createQueryBuilder('payment')
      .select('payment.status', 'status')
      .addSelect('COUNT(*)', 'count')
      .groupBy('payment.status')
      .getRawMany();

    const paymentsByStatus = paymentsByStatusResult.reduce((acc, item) => {
      acc[item.status] = parseInt(item.count);
      return acc;
    }, {});

    // Get payments by provider
    const paymentsByProviderResult = await this.paymentRepository
      .createQueryBuilder('payment')
      .select('payment.provider', 'provider')
      .addSelect('COUNT(*)', 'count')
      .groupBy('payment.provider')
      .getRawMany();

    const paymentsByProvider = paymentsByProviderResult.reduce((acc, item) => {
      acc[item.provider] = parseInt(item.count);
      return acc;
    }, {});

    return {
      totalPayments,
      totalAmount,
      pendingPayments,
      approvedPayments,
      rejectedPayments,
      paymentsByStatus,
      paymentsByProvider,
    };
  }

  /**
   * Get pending payments
   */
  async getPendingPayments(
    page: number = 1,
    limit: number = 10,
  ): Promise<IPaginationResult<Payment>> {
    const queryBuilder = this.paymentRepository.createQueryBuilder('payment');

    queryBuilder
      .leftJoinAndSelect('payment.order', 'order')
      .leftJoinAndSelect('order.user', 'user')
      .where('payment.status = :status', { status: EPaymentStatus.PENDING })
      .orderBy('payment.createdAt', 'DESC')
      .skip((page - 1) * limit)
      .take(limit);

    const [items, total] = await queryBuilder.getManyAndCount();
    
    return {
      items,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        hasNextPage: page < Math.ceil(total / limit),
        hasPreviousPage: page > 1,
      },
    };
  }
}
