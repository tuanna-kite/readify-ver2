import { IPaymentStrategy } from './interfaces/payment-strategy.interface';
import { Injectable } from '@nestjs/common';
import { MomoStrategy } from './strategies/momo/momo.strategy';
import { ManualStrategy } from './strategies/manual/manual.strategy';
import { EPaymentProvider } from './constants/payment-method.enum';

@Injectable()
export class PaymentStrategyFactory {
  private readonly providers: Map<string, IPaymentStrategy>;

  constructor(
    private readonly momo: MomoStrategy,
    private readonly manual: ManualStrategy,
  ) {
    this.providers = new Map<string, IPaymentStrategy>([
      [EPaymentProvider.MOMO.toLowerCase(), this.momo],
      [EPaymentProvider.MANUAL.toLowerCase(), this.manual],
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
