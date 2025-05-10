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
  Get,
  HttpStatus,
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

@ApiTags('Favorites')
@Controller('favorites')
export class FavoriteController {
  constructor(private readonly favoriteService: FavoriteService) {}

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
    return this.favoriteService.paginate({ page, limit }, filter);
  }
}
