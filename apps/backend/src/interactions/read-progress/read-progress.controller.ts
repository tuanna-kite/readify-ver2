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
  Param,
  Post, Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../../identity/auth/guards/jwt-auth.guard';
import { PaginationOptionsDto } from '../../common/dto/pagination-options.dto';
import { IPaginationResult } from '../../common/interfaces/pagination-result.interface';
import { IRequestWithUser } from '../../identity/auth/interfaces/request-with-user.interface';
import { ReadProgressService } from './services/read-progress.service';
import { FilterReadProgressDto } from './dtos/filter-read-progress.dto';
import { CreateReadProgressDto } from './dtos/create-read-progress.dto';
import { ReadProgress } from './entities/read-progress.entity';

@ApiTags('Read Progress')
@Controller('read-progresses')
export class ReadProgressController {
  constructor(private readonly readProgressService: ReadProgressService) {}

  /**
   * Retrieves a paginated list of read progresses
   *
   * @param paginationOptions - Pagination options
   * @param filter - Filter options
   * @returns A paginated list of read progresses
   */
  @Get('paginate')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Get paginated read progresses',
    description:
      'Retrieve a paginated list of read progresses with optional filters.',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Paginated list of read progresses',
    schema: {
      properties: {
        items: {
          type: 'array',
          items: { $ref: '#/components/schemas/ReadProgress' },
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
    @Query() filter: FilterReadProgressDto,
  ): Promise<IPaginationResult<ReadProgress>> {
    const { page = 1, limit = 10 } = paginationOptions;
    return this.readProgressService.paginate({ page, limit }, filter);
  }

  /**
   * Creates a new read progress
   * @param createReadProgressDto - Favorite data
   * @param req - Request object
   * @returns The created Favorite entity
   */
  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new read progress' })
  @ApiBody({ type: CreateReadProgressDto })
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
    @Body() createReadProgress: CreateReadProgressDto,
    @Req() req: IRequestWithUser,
  ) {
    createReadProgress.userId = req.user.id;
    return await this.readProgressService.upsertOne(createReadProgress);
  }

  /**
   * Retrieves read progress by product ID
   * @param productId - Product ID
   * @param req - Request object
   * @returns The read progress entity
   */
  @Get(':productId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get read progress by product ID' })
  async getReadProgressByProductId(
    @Param('productId') productId: string,
    @Req() req: IRequestWithUser,
  ): Promise<ReadProgress | null> {
    console.log(productId, req.user.id);
    return await this.readProgressService.getReadProgressByProductId(
      productId,
      req.user.id,
    );
  }
}
