import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CartsService } from './services/carts.service';
import { JwtAuthGuard } from '../../identity/auth/guards/jwt-auth.guard';
import { IRequestWithUser } from '../../identity/auth/interfaces/request-with-user.interface';
import { CreateCartItemDto } from './dto/create-cart-item.dto';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';
import { CartItem } from './entities/card-item.entity';
import { ECartItemType } from './enums/cart-item.type.enum';
import { ProductsService } from '../../catalogs/products/providers/products.service';

@ApiTags('Cart')
@Controller('carts')
export class CartsController {
  constructor(
    private readonly cartsService: CartsService,
    private readonly productsService: ProductsService,
  ) {}

  /**
   * Creates a new cart item
   * @param createCartItemDto - Cart item data
   * @param req - Request object
   * @returns The created CartItem entity
   */
  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new cart item' })
  @ApiResponse({
    status: 201,
    description: 'Cart item created successfully',
    schema: {
      example: {
        status: 'success',
        message: 'Cart item created successfully',
        data: {
          id: 'uuid',
          productId: 'uuid',
          quantity: 2,
          userId: 'uuid',
        },
      },
    },
  })
  async createCartItem(
    @Body() createCartItemDto: CreateCartItemDto,
    @Req() req: IRequestWithUser,
  ) {
    createCartItemDto.userId = req.user.id;
    return this.cartsService.createOne(createCartItemDto);
  }

  /**
   * Updates an existing cart item
   * @param id - Cart item ID
   * @param updateCartItemDto - Updated cart item data
   * @param req - Request object
   * @returns The updated CartItem entity
   */
  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update an existing cart item' })
  @ApiResponse({
    status: 200,
    description: 'Cart item updated successfully',
    schema: {
      example: {
        status: 'success',
        message: 'Cart item updated successfully',
        data: {
          id: 'uuid',
          productId: 'uuid',
          quantity: 3,
          userId: 'uuid',
        },
      },
    },
  })
  async updateCartItem(
    @Param('id') id: string,
    @Body() updateCartItemDto: UpdateCartItemDto,
    @Req() req: IRequestWithUser,
  ) {
    updateCartItemDto.userId = req.user.id;
    return this.cartsService.updateOne(id, updateCartItemDto);
  }

  /**
   * Deletes a cart item by ID
   * @param id - Cart item ID
   * @param req - Request object
   * @returns Success message
   */
  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete a cart item by ID' })
  @ApiResponse({
    status: 200,
    description: 'Cart item deleted successfully',
    schema: {
      example: {
        status: 'success',
        message: 'Cart item deleted successfully',
      },
    },
  })
  async deleteCartItem(@Param('id') id: string, @Req() req: IRequestWithUser) {
    return this.cartsService.deleteOne(id, req.user.id);
  }

  /**
   * Retrieves all cart items for the authenticated user
   * @param filterDto
   * @param req - Request object
   * @returns List of cart items
   */
  @Get()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get all cart items for the authenticated user' })
  @ApiResponse({
    status: 200,
    description: 'List of cart items',
    type: [CartItem],
  })
  async findAll(
    @Query() filterDto: any,
    @Req() req: IRequestWithUser,
  ): Promise<CartItem[]> {
    filterDto.userId = req.user.id;
    const data = await this.cartsService.findAll(filterDto);
    const productIds = data
      .filter((item) => item.type === ECartItemType.PRODUCT)
      .map((item) => item.referenceId);
    const products = await this.productsService.findAll({
      ids: productIds,
    });
    const productMap = new Map(
      products.map((product) => [product.id, product]),
    );
    return data.map((item) => {
      if (item.type === ECartItemType.PRODUCT) {
        return {
          ...item,
          product: productMap.get(item.referenceId),
        };
      }
      return item;
    });
  }
}
