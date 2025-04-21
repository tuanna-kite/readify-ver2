import { IPaymentStrategy } from './interfaces/payment-strategy.interface';
import { Injectable } from '@nestjs/common';
import { MomoStrategy } from './strategies/momo/momo.strategy';
import { EPaymentProvider } from './constants/payment-method.enum';

@Injectable()
export class PaymentStrategyFactory {
  private readonly providers: Map<string, IPaymentStrategy>;

  constructor(private readonly momo: MomoStrategy) {
    this.providers = new Map([
      [EPaymentProvider.MOMO.toLowerCase(), this.momo],
    ]);
  }

  getStrategy(provider: string): IPaymentStrategy {
    const strategy = this.providers.get(provider.toLowerCase());
    if (!strategy) {
      throw new Error(`Payment provider ${provider} not found`);
    }
    return strategy;
  }
}
