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
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ReviewService } from './services/review.service';
import { JwtAuthGuard } from '../../identity/auth/guards/jwt-auth.guard';
import { CreateReviewDto } from './dtos/create-review.dto';
import { PaginationOptionsDto } from '../../common/dto/pagination-options.dto';
import { FilterReviewDto } from './dtos/filter-review.dto';
import { IPaginationResult } from '../../common/interfaces/pagination-result.interface';
import { Review } from './entities/review.entity';
import { IRequestWithUser } from '../../identity/auth/interfaces/request-with-user.interface';
import { EReviewType } from './enums/review.type.enum';

@ApiTags('Reviews')
@Controller('reviews')
export class ReviewController {
  constructor(private readonly reviewService: ReviewService) {}

  /**
   * Creates a new review
   * @param createReviewDto - Review data
   * @param req - Request object
   * @returns The created Review entity
   */
  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new review' })
  @ApiBody({ type: CreateReviewDto })
  @ApiResponse({
    status: 201,
    description: 'Review created successfully',
    schema: {
      example: {
        status: 'success',
        message: 'Review created successfully',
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
  async createReview(
    @Body() createReviewDto: CreateReviewDto,
    @Req() req: IRequestWithUser,
  ) {
    createReviewDto.userId = req.user.id;
    return await this.reviewService.createOne(createReviewDto);
  }

  /**
   * Retrieves a paginated list of reviews
   *
   * @param paginationOptions - Pagination options
   * @param filter - Filter options
   * @returns A paginated list of reviews
   */
  @Get('paginate')
  @ApiOperation({
    summary: 'Get paginated reviews',
    description: 'Retrieve a paginated list of reviews with optional filters.',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Paginated list of reviews',
    schema: {
      properties: {
        items: {
          type: 'array',
          items: { $ref: '#/components/schemas/Review' },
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
    @Query() filter: FilterReviewDto,
  ): Promise<IPaginationResult<Review>> {
    const { page = 1, limit = 10 } = paginationOptions;
    return this.reviewService.paginate({ page, limit }, filter);
  }

  /**
   * Retrieves the aggregated review statistics for a specific product
   *
   * @param referenceId - The ID of the reference (e.g., product, bundle, series)
   * @param type - The type of the reference (e.g., product, bundle, series)
   * @returns The aggregated review statistics
   */
  @Get('aggregate/:referenceId')
  @ApiOperation({
    summary: 'Get aggregated review statistics',
    description:
      'Retrieve aggregated review statistics for a specific reference (e.g., product, bundle, series).',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Aggregated review statistics',
    schema: {
      properties: {
        1: { type: 'number' },
        2: { type: 'number' },
        3: { type: 'number' },
        4: { type: 'number' },
        5: { type: 'number' },
        average: { type: 'number' },
        total: { type: 'number' },
      },
    },
  })
  async aggregateReview(
    @Param('referenceId') referenceId: string,
    @Query('type') type: EReviewType,
  ): Promise<{
    1: number;
    2: number;
    3: number;
    4: number;
    5: number;
    average: number;
    total: number;
  }> {
    return this.reviewService.aggregateReview(referenceId, type);
  }
}
