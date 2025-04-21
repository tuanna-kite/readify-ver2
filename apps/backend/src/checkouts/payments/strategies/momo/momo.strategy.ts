import { Inject, Injectable } from '@nestjs/common';
import {
  ICreatePaymentRequest,
  ICreatePaymentResponse,
  IPaymentStrategy, IVerifyPaymentRequest, IVerifyPaymentResponse,
} from '../../interfaces/payment-strategy.interface';
import { PinoLoggerService } from '../../../../common/modules/logger/pino-logger.service';
import { HttpService } from '@nestjs/axios';
import { BaseStrategy } from '../base.strategy';
import { IMomoCreatePaymentRequest } from './momo.interface';
import HttpConfig from '../../../../configs/http.config';
import { ConfigType } from '@nestjs/config';

@Injectable()
export class MomoStrategy extends BaseStrategy implements IPaymentStrategy {
  constructor(
    @Inject(HttpConfig.KEY)
    private readonly Config: ConfigType<typeof HttpConfig>,
    protected readonly httpService: HttpService,
    private readonly logger: PinoLoggerService
  ) {
    super(httpService)
  }

  create(request: ICreatePaymentRequest): Promise<ICreatePaymentResponse> {
    // Implement the logic to verify a payment using Momo
    return new Promise((resolve, reject) => {
      // Simulate an asynchronous operation
      setTimeout(() => {
        resolve({ status: 'verified', data: request });
      }, 1000);
    });
  }

  verify(request: IVerifyPaymentRequest): Promise<IVerifyPaymentResponse> {
    // Implement the logic to verify a payment using Momo
    return new Promise((resolve, reject) => {
      // Simulate an asynchronous operation
      setTimeout(() => {
        resolve({ status: 'verified', data: request });
      }, 1000);
    });
  }
}
