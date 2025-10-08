import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  Param,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { FavoriteService } from './services/favorite.service';
import { JwtAuthGuard } from '../../identity/auth/guards/jwt-auth.guard';
import { CreateFavoriteDto } from './dtos/create-favorite.dto';
import { PaginationOptionsDto } from '../../common/dto/pagination-options.dto';
import { FilterFavoriteDto } from './dtos/filter-favorite.dto';
import { IPaginationResult } from '../../common/interfaces/pagination-result.interface';
import { IRequestWithUser } from '../../identity/auth/interfaces/request-with-user.interface';
import { Favorite } from './entities/favorite.entity';
import { ProductsService } from '../../catalogs/products/providers/products.service';
import { ECartItemType } from '../carts/enums/cart-item.type.enum';
import { EFavoriteType } from './enums/favorite.type.enum';

@ApiTags('Favorites')
@Controller('favorites')
export class FavoriteController {
  constructor(
    private readonly favoriteService: FavoriteService,
    private readonly productsService: ProductsService,
  ) {}

  /**
   * Creates a new favorite
   * @param createFavoriteDto - Favorite data
   * @param req - Request object
   * @returns The created Favorite entity
   */
  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new favorite' })
  @ApiBody({ type: CreateFavoriteDto })
  @ApiResponse({
    status: 201,
    description: 'Favorite created successfully',
    schema: {
      example: {
        status: 'success',
        message: 'Favorite created successfully',
        data: {
          id: 'uuid',
          content: 'Great book!',
          rating: 5,
          userId: 'uuid',
          bookId: 'uuid',
        },
      },
    },
  })
  async createFavorite(
    @Body() createFavoriteDto: CreateFavoriteDto,
    @Req() req: IRequestWithUser,
  ) {
    createFavoriteDto.userId = req.user.id;
    return await this.favoriteService.upsertOne(createFavoriteDto);
  }

  @Get(':productId/status')
  @UseGuards(JwtAuthGuard)
  async getFavoriteStatus(
    @Param('productId') productId: string,
    @Req() req: IRequestWithUser,
  ) {
    return this.favoriteService.getStatus(req.user.id, productId);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  async removeFavorite(@Param('id') id: string, @Req() req: IRequestWithUser) {
    const exist = await this.favoriteService.findById(id);
    console.log('removeFavorite: ', exist);
    if (exist && exist.userId == req.user.id) {
      return this.favoriteService.remove(id);
    }

    return null;
  }

  /**
   * Retrieves a paginated list of favorites
   *
   * @param paginationOptions - Pagination options
   * @param filter - Filter options
   * @returns A paginated list of favorites
   */
  @Get('paginate')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Get paginated favorites',
    description:
      'Retrieve a paginated list of favorites with optional filters.',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Paginated list of favorites',
    schema: {
      properties: {
        items: {
          type: 'array',
          items: { $ref: '#/components/schemas/Favorite' },
        },
        total: { type: 'number' },
        page: { type: 'number' },
        limit: { type: 'number' },
        totalPages: { type: 'number' },
        hasNextPage: { type: 'boolean' },
        hasPreviousPage: { type: 'boolean' },
      },
    },
  })
  async paginate(
    @Query() paginationOptions: PaginationOptionsDto,
    @Query() filter: FilterFavoriteDto,
  ): Promise<IPaginationResult<Favorite>> {
    const { page = 1, limit = 10 } = paginationOptions;
    const { items, meta, links } = await this.favoriteService.paginate(
      { page, limit },
      filter,
    );
    const productIds = items
      .filter((item) => item.type === EFavoriteType.PRODUCT)
      .map((item) => item.referenceId);
    const products = await this.productsService.findByIds(productIds);
    const productMap = new Map(
      products.map((product) => [product.id, product]),
    );
    const data = items.map((item) => {
      if (item.type === EFavoriteType.PRODUCT) {
        return {
          ...item,
          product: productMap.get(item.referenceId),
        };
      }
      return item;
    });
    return {
      items: data,
      meta,
      links,
    };
  }
}
