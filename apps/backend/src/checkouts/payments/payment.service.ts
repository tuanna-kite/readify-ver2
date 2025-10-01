import { Injectable } from '@nestjs/common';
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

    queryBuilder.leftJoinAndSelect('payment.order', 'order');

    queryBuilder.where('order.userId = :userId', {
      userId: queryDto.userId,
    });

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
}
