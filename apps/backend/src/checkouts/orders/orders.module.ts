import { Module } from '@nestjs/common';
import { OrdersService } from './services/orders.service';
import { OrdersController } from './controllers/orders.controller';
import { AdminOrdersController } from './controllers/admin-orders.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Order } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity';
import { PaginationService } from '../../common/services/pagination.service';
import { JwtModule } from '@nestjs/jwt';
import JwtConfig from '../../configs/jwt.config';
import { UsersModule } from '../../identity/users/users.module';
import { PaymentsModule } from '../payments/payments.module';
import { OrderItemController } from './controllers/order-item.controller';
import { OrderItemService } from './services/order-item.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Order, OrderItem]),
    JwtModule.registerAsync(JwtConfig.asProvider()),
    UsersModule,
    PaymentsModule,
  ],
  controllers: [OrdersController, OrderItemController, AdminOrdersController],
  providers: [OrdersService, OrderItemService, PaginationService],
})
export class OrdersModule {}
