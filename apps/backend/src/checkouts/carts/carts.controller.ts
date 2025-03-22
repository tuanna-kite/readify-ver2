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
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CartsService } from './providers/carts.service';
import { AddCartItemDto } from './dto/add-cart-item.dto';
import { JwtAuthGuard } from '../../identity/auth/guards/jwt-auth.guard';
import { IRequestWithUser } from '../../identity/auth/interfaces/request-with-user.interface';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';
import { cartSchema } from './schemas/cart.schema';

@ApiTags('Cart')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('carts')
export class CartsController {
  constructor(private readonly cartsService: CartsService) {}

  /**
   * Get current user's cart and detailed items (product, bundle, or series).
   */
  @Get()
  @ApiOperation({ summary: 'Get current user cart' })
  @ApiResponse({
    status: 200,
    description: 'Successfully retrieved cart with item details',
    schema: cartSchema,
  })
  getDetail(@Req() req: IRequestWithUser) {
    return this.cartsService.getCart(req.user!.id);
  }

  /**
   * Add an item (product, bundle, or series) to the cart.
   */
  @Post('add')
  @ApiOperation({ summary: 'Add item to cart' })
  @ApiBody({ type: AddCartItemDto })
  @ApiResponse({
    status: 200,
    description: 'Item added successfully',
    schema: cartSchema,
  })
  addCartItem(@Req() req: IRequestWithUser, @Body() dto: AddCartItemDto) {
    return this.cartsService.addItem(req.user!.id, dto);
  }

  /**
   * Update quantity of an existing cart item.
   */
  @Patch('items/:itemId')
  @ApiOperation({ summary: 'Update cart item quantity' })
  @ApiParam({ name: 'itemId', description: 'Cart item ID' })
  @ApiBody({ type: UpdateCartItemDto })
  @ApiResponse({
    status: 200,
    description: 'Cart item updated successfully',
    schema: cartSchema,
  })
  updateCartItem(
    @Req() req: IRequestWithUser,
    @Param('itemId') itemId: string,
    @Body() dto: UpdateCartItemDto,
  ) {
    return this.cartsService.updateItemQuantity(
      req.user!.id,
      itemId,
      dto.quantity,
    );
  }

  /**
   * Remove an item from the cart.
   */
  @Delete('items/:itemId')
  @ApiOperation({ summary: 'Remove item from cart' })
  @ApiParam({ name: 'itemId', description: 'ID of the cart item to remove' })
  @ApiResponse({
    status: 200,
    description: 'Item removed from cart successfully',
    schema: cartSchema,
  })
  deleteCartItem(
    @Req() req: IRequestWithUser,
    @Param('itemId') itemId: string,
  ) {
    return this.cartsService.removeItem(req.user!.id, itemId);
  }

  /**
   * Clear the entire cart.
   */
  @Delete('clear')
  @ApiOperation({ summary: 'Clear all items in cart' })
  @ApiResponse({
    status: 200,
    description: 'Cart cleared successfully',
    schema: {
      example: {
        status: 'success',
        message: 'Cart cleared',
        data: null,
      },
    },
  })
  clearCart(@Req() req: IRequestWithUser) {
    return this.cartsService.clearCart(req.user!.id);
  }

  /**
   * Apply promotion code (voucher/coupon/discount).
   */
  @Post('apply-code')
  @ApiOperation({ summary: 'Apply promotion code to cart' })
  @ApiBody({
    schema: {
      example: {
        code: 'SALE50',
      },
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Promotion code applied',
    schema: {
      example: {
        status: 'success',
        message: 'Promotion code applied',
      },
    },
  })
  applyPromotionCode() {
    return { message: 'Promotion code applied successfully' };
  }

  /**
   * Remove promotion code from the cart.
   */
  @Delete('remove-code')
  @ApiOperation({ summary: 'Remove applied promotion code' })
  @ApiResponse({
    status: 200,
    description: 'Promotion code removed',
    schema: {
      example: {
        status: 'success',
        message: 'Promotion code removed',
      },
    },
  })
  removePromotionCode() {
    return { message: 'Promotion code removed successfully' };
  }
}
