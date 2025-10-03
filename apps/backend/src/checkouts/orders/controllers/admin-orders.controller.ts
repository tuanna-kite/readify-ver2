import { Body, Controller, Get, Param, Patch, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiParam, ApiQuery, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../../identity/auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../../identity/auth/guards/roles.guard';
import { Roles } from '../../../identity/auth/decorators/roles.decorator';
import { ERole } from '../../../identity/auth/enums/role.enum';
import { OrdersService } from '../services/orders.service';
import { IPaginationResult } from '../../../common/interfaces/pagination-result.interface';
import { Order } from '../entities/order.entity';
import { ListOrderDto } from '../dtos/list-order.dto';
import { UpdateOrderDto } from '../dtos/update-order.dto';

@ApiTags('Admin Orders')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(ERole.ADMIN)
@Controller('admin/orders')
export class AdminOrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get('paginate')
  @ApiOperation({ summary: 'Admin - Paginate orders' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  async paginate(
    @Query() listOrderDto: ListOrderDto,
  ): Promise<IPaginationResult<Order>> {
    // Admin listing: do not set userId; service supports global listing
    return this.ordersService.listWithPage(listOrderDto, undefined as any);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Admin - Get order by ID' })
  @ApiParam({ name: 'id', description: 'Order ID' })
  async getOrder(@Param('id') id: string): Promise<Order> {
    return this.ordersService.getOrderByIdAdmin(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Admin - Update order' })
  @ApiParam({ name: 'id', description: 'Order ID' })
  async updateOrder(
    @Param('id') id: string,
    @Body() updateOrderDto: UpdateOrderDto,
  ): Promise<Order> {
    return this.ordersService.updateOrderAdmin(id, updateOrderDto);
  }
}


