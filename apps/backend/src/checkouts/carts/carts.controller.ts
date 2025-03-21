import { Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { CartsService } from './providers/carts.service';

@Controller('carts')
export class CartsController {
  constructor(private readonly cartsService: CartsService) {}

  @Get()
  getDetail() {}

  @Post('/add')
  addCartItem() {}

  @Delete(':itemId')
  deleteCartItem(@Param('itemId') itemId: string) {}

  @Delete('clear')
  clearCart() {}

  @Post('apply-code')
  applyPromotionCode() {}

  @Delete('remove-code')
  removePromotionCode() {}
}
