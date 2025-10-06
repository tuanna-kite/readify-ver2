import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../../../identity/auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../../identity/auth/guards/roles.guard';
import { Roles } from '../../../identity/auth/decorators/roles.decorator';
import { ERole } from '../../../identity/auth/enums/role.enum';
import { PaymentService } from '../payment.service';
import { IPaginationResult } from '../../../common/interfaces/pagination-result.interface';
import { Payment } from '../entities/payment.entity';
import { ListPaymentDto } from '../dtos/list-payment.dto';
import { EPaymentStatus } from '../constants/payment-status.enum';

@ApiTags('Admin Payments')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(ERole.ADMIN)
@Controller('admin/payments')
export class AdminPaymentController {
  constructor(private readonly paymentService: PaymentService) {}

  @Get('paginate')
  @ApiOperation({ 
    summary: 'Admin - List all payments with pagination',
    description: 'Get paginated list of all payments for admin management'
  })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Items per page' })
  @ApiQuery({ name: 'status', required: false, enum: EPaymentStatus, description: 'Filter by payment status' })
  @ApiQuery({ name: 'provider', required: false, type: String, description: 'Filter by payment provider' })
  @ApiQuery({ name: 'orderId', required: false, type: String, description: 'Filter by order ID' })
  @ApiResponse({
    status: 200,
    description: 'Paginated list of payments',
    type: 'object',
  })
  async paginate(
    @Query() listPaymentDto: ListPaymentDto,
  ): Promise<IPaginationResult<Payment>> {
    // Admin listing: do not set userId; service supports global listing
    return this.paymentService.listWithPage(listPaymentDto, undefined as any);
  }

  @Get(':id')
  @ApiOperation({ 
    summary: 'Admin - Get payment by ID',
    description: 'Get detailed information about a specific payment'
  })
  @ApiParam({ name: 'id', description: 'Payment ID' })
  @ApiResponse({
    status: 200,
    description: 'Payment details',
    type: Payment,
  })
  @ApiResponse({
    status: 404,
    description: 'Payment not found',
  })
  async getPayment(@Param('id') id: string): Promise<Payment> {
    return this.paymentService.getPaymentById(id);
  }

  @Patch(':id/approve')
  @ApiOperation({ 
    summary: 'Admin - Approve payment',
    description: 'Manually approve a pending payment'
  })
  @ApiParam({ name: 'id', description: 'Payment ID' })
  @ApiResponse({
    status: 200,
    description: 'Payment approved successfully',
    type: Payment,
  })
  @ApiResponse({
    status: 400,
    description: 'Payment cannot be approved',
  })
  @ApiResponse({
    status: 404,
    description: 'Payment not found',
  })
  async approvePayment(@Param('id') id: string): Promise<Payment> {
    return this.paymentService.approveManual(id);
  }

  @Patch(':id/reject')
  @ApiOperation({ 
    summary: 'Admin - Reject payment',
    description: 'Reject a payment and mark it as failed'
  })
  @ApiParam({ name: 'id', description: 'Payment ID' })
  @ApiResponse({
    status: 200,
    description: 'Payment rejected successfully',
    type: Payment,
  })
  @ApiResponse({
    status: 400,
    description: 'Payment cannot be rejected',
  })
  @ApiResponse({
    status: 404,
    description: 'Payment not found',
  })
  async rejectPayment(@Param('id') id: string): Promise<Payment> {
    return this.paymentService.rejectPayment(id);
  }

  @Patch(':id/status')
  @ApiOperation({ 
    summary: 'Admin - Update payment status',
    description: 'Update payment status manually'
  })
  @ApiParam({ name: 'id', description: 'Payment ID' })
  @ApiResponse({
    status: 200,
    description: 'Payment status updated successfully',
    type: Payment,
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid status update',
  })
  @ApiResponse({
    status: 404,
    description: 'Payment not found',
  })
  async updatePaymentStatus(
    @Param('id') id: string,
    @Body() body: { status: EPaymentStatus; reason?: string },
  ): Promise<Payment> {
    return this.paymentService.updatePaymentStatus(id, body.status, body.reason);
  }

  @Get('statistics/overview')
  @ApiOperation({ 
    summary: 'Admin - Get payment statistics',
    description: 'Get overview statistics of payments'
  })
  @ApiResponse({
    status: 200,
    description: 'Payment statistics',
    type: 'object',
  })
  async getPaymentStatistics(): Promise<{
    totalPayments: number;
    totalAmount: number;
    pendingPayments: number;
    approvedPayments: number;
    rejectedPayments: number;
    paymentsByStatus: Record<string, number>;
    paymentsByProvider: Record<string, number>;
  }> {
    return this.paymentService.getPaymentStatistics();
  }

  @Get('pending/list')
  @ApiOperation({ 
    summary: 'Admin - List pending payments',
    description: 'Get list of all pending payments that need approval'
  })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiResponse({
    status: 200,
    description: 'List of pending payments',
    type: 'object',
  })
  async getPendingPayments(
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ): Promise<IPaginationResult<Payment>> {
    return this.paymentService.getPendingPayments(page, limit);
  }
}
