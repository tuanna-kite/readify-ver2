import { Inject, Injectable } from '@nestjs/common';
import {
  ICreatePaymentRequest,
  ICreatePaymentResponse,
  IPaymentStrategy,
  IVerifyPaymentRequest,
  IVerifyPaymentResponse,
} from '../../interfaces/payment-strategy.interface';
import { PinoLoggerService } from '../../../../common/modules/logger/pino-logger.service';
import { HttpService } from '@nestjs/axios';
import { BaseStrategy } from '../base.strategy';
import HttpConfig from '../../../../configs/http.config';
import { ConfigType } from '@nestjs/config';
import { EPaymentStatus } from '../../constants/payment-status.enum';

@Injectable()
export class ManualStrategy extends BaseStrategy implements IPaymentStrategy {
  constructor(
    @Inject(HttpConfig.KEY)
    private readonly httpConfig: ConfigType<typeof HttpConfig>,
    protected readonly httpService: HttpService,
    private readonly logger: PinoLoggerService,
  ) {
    super(httpService);
  }

  async create(request: ICreatePaymentRequest): Promise<ICreatePaymentResponse> {
    this.logger.log(
      `Manual payment created for order ${request.orderCode} with amount ${request.amount}`,
    );
    return {
      message:
        'Manual payment initiated successfully. Please confirm the payment manually.',
      payUrl: `manual://${request.orderCode}`,
      deeplink: undefined,
      qrCodeUrl: undefined,
      deeplinkMiniApp: undefined,
    };
  }

  /**
   * Verifies the MoMo payment result using signature and resultCode.
   */
  verify(payload: IVerifyPaymentRequest): Promise<IVerifyPaymentResponse> {
    return Promise.resolve({});
  }

  ipn<T>(data: any): {
    status: string;
    message?: string;
    data?: T;
  } {
    return {
      status: 'success',
      message: 'Manual payment confirmation received.',
      data,
    } as { status: string; message?: string; data?: T };
  }

  mapProviderStatusToPaymentStatus(
    providerStatus: string | number,
      ): EPaymentStatus {
    return EPaymentStatus.PENDING;
  }

  handleResponse(response: any): any {
    return response;
  }
}
