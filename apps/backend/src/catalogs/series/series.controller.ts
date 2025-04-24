import { Body, Controller, Get, HttpStatus, Param, Post, Query, UseGuards } from '@nestjs/common';
import { SeriesService } from './providers/series.service';
import { CreateSeriesDto } from './dto/create-series.dto';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
  ApiBearerAuth, ApiQuery, ApiParam,
} from '@nestjs/swagger';
import { Series } from './entities/series.entity';
import { JwtAuthGuard } from '../../identity/auth/guards/jwt-auth.guard';
import { PaginationOptionsDto } from '../../common/dto/pagination-options.dto';
import { IPaginationResult } from '../../common/interfaces/pagination-result.interface';
import { FilterSeriesDto } from './dto/filter-series.dto';

@ApiTags('Series')
@Controller('series')
export class SeriesController {
  constructor(private readonly seriesService: SeriesService) {}

  /**
   * Creates a new book series with optional product associations
   * @param createSeriesDto - Series creation DTO
   * @returns The created series entity
   */
  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new book series' })
  @ApiBody({ type: CreateSeriesDto })
  @ApiResponse({
    status: 201,
    description: 'Series created successfully',
    schema: {
      example: {
        status: 'success',
        message: 'Series created successfully',
        data: {
          id: 'uuid',
          name: 'Modern JavaScript Series',
          slug: 'modern-javascript-series',
          description: 'A series of books on modern JavaScript techniques.',
          products: [
            {
              id: 'uuid',
              title: 'JavaScript Basics',
              slug: 'javascript-basics',
            },
          ],
        },
      },
    },
  })
  @ApiResponse({ status: 409, description: 'Series already exists' })
  public create(@Body() createSeriesDto: CreateSeriesDto): Promise<Series> {
    return this.seriesService.createOne(createSeriesDto);
  }

  /**
   * Retrieves a paginated list of series
   *
   * @param paginationDto - Pagination parameters
   * @param filterDto - Filter criteria
   * @returns Paginated result containing series and metadata
   */
  @Get('paginate')
  @ApiOperation({
    summary: 'Get paginated series',
    description:
      'Retrieves a paginated list of series with filtering options.',
  })
  @ApiQuery({
    name: 'page',
    required: false,
    description: 'Page number (starts from 1)',
    type: Number,
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    description: 'Items per page',
    type: Number,
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Paginated list of series',
    schema: {
      properties: {
        items: {
          type: 'array',
          items: { $ref: '#/components/schemas/Series' },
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
    @Query() paginationDto: PaginationOptionsDto,
    @Query() filterDto: FilterSeriesDto,
  ): Promise<IPaginationResult<Series>> {
    const { page = 1, limit = 10 } = paginationDto;
    return this.seriesService.paginate({ page, limit }, filterDto);
  }

  /**
   * Retrieves a series by their slug
   * @param slug - Unique slug identifier
   * @returns The Series entity
   */
  @Get('slug/:slug')
  @ApiOperation({ summary: 'Get series by slug' })
  @ApiParam({ name: 'slug', description: 'Series slug' })
  @ApiResponse({
    status: 200,
    description: 'Series found',
    schema: {
      example: {
        status: 'success',
        message: 'Series retrieved successfully',
        data: {
          id: 'uuid',
          name: 'J.R.R. Tolkien',
          image: 'https://example.com/image.jpg',
          slug: 'jrr-tolkien',
          introduction: 'Series of The Lord of the Rings',
        },
      },
    },
  })
  @ApiResponse({ status: 404, description: 'Series not found' })
  public async getOne(@Param('slug') slug: string): Promise<Series> {
    return this.seriesService.findBySlug(slug);
  }
}
