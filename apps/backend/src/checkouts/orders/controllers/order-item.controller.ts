import { Controller, Get, Query, Req, UseGuards } from '@nestjs/common';
import { IRequestWithUser } from '../../../identity/auth/interfaces/request-with-user.interface';
import { IPaginationResult } from '../../../common/interfaces/pagination-result.interface';
import { JwtAuthGuard } from '../../../identity/auth/guards/jwt-auth.guard';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { OrderItemService } from '../services/order-item.service';
import { OrderItem } from '../entities/order-item.entity';
import { ListOrderItemDto } from '../dtos/list-order-item.dto';

@ApiTags('Order Items')
@Controller('order-items')
export class OrderItemController {
  constructor(private readonly orderItemService: OrderItemService) {}

  @Get('paginate')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  async paginate(
    @Query() listOrderItemDto: ListOrderItemDto,
    @Req() req: IRequestWithUser,
  ): Promise<IPaginationResult<OrderItem>> {
    listOrderItemDto.userId = req.user.id;
    return this.orderItemService.listWithPage(listOrderItemDto, req);
  }
}
