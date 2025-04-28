import { Inject, Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import * as crypto from 'crypto';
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
import { IMomoCreatePaymentRequest } from './momo.interface';
import HttpConfig from '../../../../configs/http.config';
import { ConfigType } from '@nestjs/config';
import { ELanguage, ERequestType } from './momo.enum';
import MomoConfig from '../../../../configs/momo.config';

@Injectable()
export class MomoStrategy extends BaseStrategy implements IPaymentStrategy {
  constructor(
    @Inject(HttpConfig.KEY)
    private readonly httpConfig: ConfigType<typeof HttpConfig>,
    @Inject(MomoConfig.KEY)
    private readonly momoConfig: ConfigType<typeof MomoConfig>,
    protected readonly httpService: HttpService,
    private readonly logger: PinoLoggerService,
  ) {
    super(httpService);
  }

  ipn(data: {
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
  }): {
    status: string;
    message?: string;
    data?: any;
  } {
    const signature = this.generateSignature(data, [
      'amount',
      'extraData',
      'message',
      'orderId',
      'orderInfo',
      'orderType',
      'partnerCode',
      'payType',
      'requestId',
      'responseTime',
      'resultCode',
      'transId',
    ]);
    if (signature !== data.signature) {
      this.logger.error('Invalid Momo payment signature', JSON.stringify(data));
      return {
        status: 'error',
        message: 'Invalid signature',
      };
    }
    if (data.resultCode === 0) {
      return {
        status: 'success',
        data,
      };
    } else {
      this.logger.error('Unknown Momo payment status', JSON.stringify(data));
      return {
        status: 'error',
        message: data.message,
      };
    }
  }

  handleResponse(response: {
    resultCode: number;
    message: string;
    [key: string]: any;
  }) {
    switch (response.resultCode) {
      case 0:
        return response;
      default:
        this.logger.error(
          'Unknown Momo payment status',
          JSON.stringify(response),
        );
        throw new Error(response.message);
    }
  }

  async create(
    request: ICreatePaymentRequest,
  ): Promise<ICreatePaymentResponse> {
    const momoRequest: IMomoCreatePaymentRequest = {
      partnerCode: this.momoConfig.partnerCode as string,
      redirectUrl: this.momoConfig.redirectUrl as string,
      ipnUrl: this.momoConfig.ipnUrl as string,
      requestType: ERequestType.CAPTURE_WALLET,
      lang: ELanguage.VI,
      requestId: uuidv4(),
      amount: request.amount,
      orderId: request.orderCode,
      orderInfo: request.orderInfo,
      extraData: request?.extraData || '',
      signature: '',
    };
    momoRequest.signature = this.generateSignature(momoRequest, [
      'amount',
      'extraData',
      'ipnUrl',
      'orderId',
      'orderInfo',
      'partnerCode',
      'redirectUrl',
      'requestId',
      'requestType',
    ]);
    const config = {
      ...this.httpConfig,
      baseURL: this.momoConfig.apiUrl as string,
      url: '/v2/gateway/api/create',
      method: 'POST',
      data: momoRequest,
    };
    return this.fetcher<ICreatePaymentResponse>(config);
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

  generateSignature(request: Record<string, any>, fields: string[]): string {
    const rawSignature = `accessKey=${this.momoConfig.accessKey}&${fields
      .map((field) => {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
        let value = request[field];
        if (field === 'extraData') {
          value = value ? btoa(value) : '';
        }
        return `${field}=${value}`;
      })
      .join('&')}`;
    return crypto
      .createHmac('sha256', this.momoConfig.secretKey as string)
      .update(rawSignature)
      .digest('hex');
  }
}
