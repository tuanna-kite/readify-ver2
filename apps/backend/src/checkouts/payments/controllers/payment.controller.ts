import { Body, Controller, Param, Post } from '@nestjs/common';
import { PaymentService } from '../payment.service';
import { EPaymentProvider } from '../constants/payment-method.enum';

@Controller('payments')
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}

  @Post(':provider/ipn')
  async handleIpn(
    @Param() provider: EPaymentProvider,
    @Body() body: any,
  ): Promise<any> {
    return this.paymentService.handleIpn(provider, body);
  }
}
