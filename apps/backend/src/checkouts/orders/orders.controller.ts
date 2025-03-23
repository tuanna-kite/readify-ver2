import { Controller } from '@nestjs/common';
import { OrdersService } from './providers/orders.service';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}
}
