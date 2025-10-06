import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { HttpModule } from '@nestjs/axios';
import { EConfigKeys } from '../../configs/config-keys';
import { MomoStrategy } from './strategies/momo/momo.strategy';
import { ManualStrategy } from './strategies/manual/manual.strategy';
import { PaymentService } from './payment.service';
import { PaymentStrategyFactory } from './payment-strategy.factory';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Payment } from './entities/payment.entity';
import { PaginationService } from '../../common/services/pagination.service';
import { PaymentController } from './controllers/payment.controller';
import { AdminPaymentController } from './controllers/admin-payment.controller';
import { JwtModule } from '@nestjs/jwt';
import JwtConfig from '../../configs/jwt.config';
import { UsersModule } from '../../identity/users/users.module';

@Module({
  imports: [
    JwtModule.registerAsync(JwtConfig.asProvider()),
    UsersModule,
    HttpModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        timeout: configService.get(`${EConfigKeys.Http}.timeout`),
        maxRedirects: configService.get(`${EConfigKeys.Http}.maxRedirects`),
      }),
    }),
    TypeOrmModule.forFeature([Payment]),
  ],
  controllers: [PaymentController, AdminPaymentController],
  providers: [
    PaginationService,
    PaymentService,
    PaymentStrategyFactory,
    MomoStrategy,
    ManualStrategy,
  ],
  exports: [PaymentService],
})
export class PaymentsModule {}
