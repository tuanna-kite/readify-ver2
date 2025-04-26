import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { HttpModule } from '@nestjs/axios';
import { EConfigKeys } from '../../configs/config-keys';
import { MomoStrategy } from './strategies/momo/momo.strategy';
import { PaymentService } from './payment.service';
import { PaymentStrategyFactory } from './payment-strategy.factory';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Payment } from './entities/payment.entity';

@Module({
  imports: [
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
  providers: [PaymentService, PaymentStrategyFactory, MomoStrategy],
  exports: [PaymentService],
})
export class PaymentsModule {}
