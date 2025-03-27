import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CartsService } from '../services/carts.service';
import { JwtAuthGuard } from '../../../identity/auth/guards/jwt-auth.guard';
import { IRequestWithUser } from '../../../identity/auth/interfaces/request-with-user.interface';
import { AddCartItemDto } from '../dto/add-cart-item.dto';
import { UpdateCartItemDto } from '../dto/update-cart-item.dto';
import { CartApplyPromotionDto } from '../dto/cart-apply-promotion.dto';

@ApiTags('Cart')
@Controller('carts')
export class CartsController {
  constructor(private readonly cartsService: CartsService) {}

  @Get()
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Get current user cart' })
  @ApiResponse({
    status: 200,
    description: 'Cart retrieved successfully',
  })
  async getCart(@Req() req: IRequestWithUser) {
    return this.cartsService.getCart(req.user.id);
  }

  @Post('items')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Add item to cart' })
  @ApiResponse({
    status: 201,
    description: 'Item added to cart successfully',
  })
  async addItem(@Req() req: IRequestWithUser, @Body() dto: AddCartItemDto) {
    return this.cartsService.addItem(dto, req.user.id);
  }

  @Patch('items/:itemId')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Update cart item quantity' })
  @ApiResponse({
    status: 200,
    description: 'Cart item updated successfully',
  })
  async updateItemQuantity(
    @Req() req: IRequestWithUser,
    @Param('itemId') itemId: string,
    @Body() dto: UpdateCartItemDto,
  ) {
    return this.cartsService.updateItemQuantity(itemId, dto, req.user.id);
  }

  @Delete('items/:itemId')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Remove item from cart' })
  @ApiResponse({
    status: 200,
    description: 'Item removed from cart successfully',
  })
  async removeItem(
    @Req() req: IRequestWithUser,
    @Param('itemId') itemId: string,
  ) {
    return this.cartsService.removeItem(itemId, req.user.id);
  }

  @Delete('clear')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Clear cart' })
  @ApiResponse({
    status: 200,
    description: 'Cart cleared successfully',
  })
  async clearCart(@Req() req: IRequestWithUser) {
    await this.cartsService.clearCart(req.user.id);
    return { message: 'Cart cleared successfully' };
  }

  @Post('promotions')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Apply promotion to cart' })
  @ApiResponse({
    status: 200,
    description: 'Promotion applied successfully',
  })
  async applyPromotion(
    @Req() req: IRequestWithUser,
    @Body() dto: CartApplyPromotionDto,
  ) {
    return this.cartsService.applyPromotion(dto, req.user.id);
  }

  @Delete('promotions/:promotionId')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Remove promotion from cart' })
  @ApiResponse({
    status: 200,
    description: 'Promotion removed successfully',
  })
  async removePromotion(
    @Req() req: IRequestWithUser,
    @Param('promotionId') promotionId: string,
  ) {
    return this.cartsService.removePromotion(promotionId, req.user.id);
  }

  @Post('merge')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Merge anonymous cart with user cart' })
  @ApiResponse({
    status: 200,
    description: 'Carts merged successfully',
  })
  async mergeCarts(
    @Req() req: IRequestWithUser,
    @Body() dto: { sessionId: string },
  ) {
    return this.cartsService.mergeCart(dto.sessionId, req.user.id);
  }
}
