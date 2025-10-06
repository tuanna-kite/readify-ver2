import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { OrdersService } from '../services/orders.service';
import { IRequestWithUser } from '../../../identity/auth/interfaces/request-with-user.interface';
import { CreateOrderDto } from '../dtos/create-order.dto';
import { IPaginationResult } from '../../../common/interfaces/pagination-result.interface';
import { Order } from '../entities/order.entity';
import { ListOrderDto } from '../dtos/list-order.dto';
import { JwtAuthGuard } from '../../../identity/auth/guards/jwt-auth.guard';
import { ApiBearerAuth } from '@nestjs/swagger';
import { UpdateOrderDto } from '../dtos/update-order.dto';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  createOrder(
    @Body() createOrderDto: CreateOrderDto,
    @Req() req: IRequestWithUser,
  ) {
    return this.ordersService.createOrder(createOrderDto, req.user);
  }

  @Get('paginate')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  async paginate(
    @Query() listOrderDto: ListOrderDto,
    @Req() req: IRequestWithUser,
  ): Promise<IPaginationResult<Order>> {
    listOrderDto.userId = req.user.id;
    return this.ordersService.listWithPage(listOrderDto, req);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  async getList(
    @Query() listOrderDto: ListOrderDto,
    @Req() req: IRequestWithUser,
  ): Promise<IPaginationResult<Order>> {
    listOrderDto.userId = req.user.id;
    return this.ordersService.listWithPage(listOrderDto, req);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  async getOrder(
    @Param('id') id: string,
    @Req() req: IRequestWithUser,
  ): Promise<Order> {
    return this.ordersService.getOrder(id, req.user);
  }

  // @Patch(':id')
  // @UseGuards(JwtAuthGuard)
  // @ApiBearerAuth()
  // async updateOrder(
  //   @Param('id') id: string,
  //   @Body() updateOrderDto: UpdateOrderDto,
  //   @Req() req: IRequestWithUser,
  // ): Promise<Order> {
  //   return this.ordersService.updateOrder(id, req.user, updateOrderDto);
  // }
}
