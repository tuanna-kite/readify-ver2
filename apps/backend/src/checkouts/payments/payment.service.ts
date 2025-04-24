import { Injectable } from '@nestjs/common';
import { PaymentStrategyFactory } from './payment-strategy.factory';

@Injectable()
export class PaymentService {
  constructor(private readonly factory: PaymentStrategyFactory) {
  }


}