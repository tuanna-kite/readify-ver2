import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { PaymentService } from '../payment.service';
import { EPaymentProvider } from '../constants/payment-method.enum';
import { JwtAuthGuard } from '../../../identity/auth/guards/jwt-auth.guard';
import { Roles } from '../../../identity/auth/decorators/roles.decorator';
import { RolesGuard } from '../../../identity/auth/guards/roles.guard';
import { ERole } from '../../../identity/auth/enums/role.enum';
import { ApiBearerAuth, ApiBody, ApiParam } from '@nestjs/swagger';
import { IRequestWithUser } from '../../../identity/auth/interfaces/request-with-user.interface';
import { IPaginationResult } from '../../../common/interfaces/pagination-result.interface';
import { Payment } from '../entities/payment.entity';
import { ListPaymentDto } from '../dtos/list-payment.dto';

@Controller('payments')
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}

  @Post(':provider/ipn')
  @ApiParam({
    name: 'provider',
    enum: EPaymentProvider,
    description: 'Payment provider',
  })
  @ApiBody({
    description: 'IPN data',
    type: 'object',
  })
  async handleIpn(
    @Param('provider') provider: EPaymentProvider,
    @Body() body: any,
  ): Promise<any> {
    return this.paymentService.handleIpn(provider, body);
  }

  @Get('paginate')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  async paginate(
    @Query() listPaymentDto: ListPaymentDto,
    @Req() req: IRequestWithUser,
  ): Promise<IPaginationResult<Payment>> {
    listPaymentDto.userId = req.user.id;
    return this.paymentService.listWithPage(listPaymentDto, req);
  }

  // @Post(':id/approve')
  // @UseGuards(JwtAuthGuard, RolesGuard)
  // @Roles(ERole.ADMIN)
  // @ApiBearerAuth()
  // @ApiParam({ name: 'id', description: 'Payment ID' })
  // async approve(@Param('id') id: string) {
  //   return this.paymentService.approveManual(id);
  // }
}
