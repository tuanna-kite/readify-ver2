import { Body, Controller, Get, HttpStatus, Param, Post, Query, UseGuards } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
  ApiParam,
  ApiBearerAuth, ApiQuery,
} from '@nestjs/swagger';
import { CreateCategoryDto } from './dto/create-category.dto';
import { CategoriesService } from './providers/categories.service';
import { JwtAuthGuard } from '../../identity/auth/guards/jwt-auth.guard';
import { PaginationOptionsDto } from '../../common/dto/pagination-options.dto';
import { IPaginationResult } from '../../common/interfaces/pagination-result.interface';
import { FilterCategoryDto } from './dto/filter-category.dto';
import { Category } from './entities/category.entity';

@ApiTags('Categories')
@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  /**
   * Creates a new category
   */
  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new category' })
  @ApiBody({ type: CreateCategoryDto })
  @ApiResponse({
    status: 201,
    description: 'Category created successfully',
    schema: {
      example: {
        status: 'success',
        message: 'Category created successfully',
        data: {
          id: 'uuid',
          name: 'Science',
          slug: 'science',
          parentId: null,
        },
      },
    },
  })
  @ApiResponse({ status: 409, description: 'Category already exists' })
  create(@Body() createCategoryDto: CreateCategoryDto) {
    return this.categoriesService.createOne(createCategoryDto);
  }

  /**
   * Retrieves all categories with optional filtering
   *
   * @param filterDto - Filter criteria for categories
   * @returns Array of categories matching the criteria
   */
  @Get()
  @ApiOperation({
    summary: 'Get all categories',
    description:
      'Retrieves all categories with optional filtering by various criteria.',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'List of categories based on filter criteria',
    type: [Category],
  })
  async findAll(@Query() filterDto: FilterCategoryDto): Promise<Category[]> {
    return this.categoriesService.findAll(filterDto);
  }

  /**
   * Retrieves a paginated list of categories
   *
   * @param paginationDto - Pagination parameters
   * @param filterDto - Filter criteria
   * @returns Paginated result containing categories and metadata
   */
  @Get('paginate')
  @ApiOperation({
    summary: 'Get paginated categories',
    description:
      'Retrieves a paginated list of categories with filtering options.',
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
    description: 'Paginated list of categories',
    schema: {
      properties: {
        items: {
          type: 'array',
          items: { $ref: '#/components/schemas/Category' },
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
    @Query() filterDto: FilterCategoryDto,
  ): Promise<IPaginationResult<Category>> {
    const { page = 1, limit = 10 } = paginationDto;
    return this.categoriesService.paginate({ page, limit }, filterDto);
  }

  /**
   * Retrieves a category by slug
   */
  @Get(':slug')
  @ApiOperation({ summary: 'Get category by slug' })
  @ApiParam({ name: 'slug', description: 'The slug of the category' })
  @ApiResponse({
    status: 200,
    description: 'Category retrieved successfully',
    schema: {
      example: {
        status: 'success',
        message: 'Request successful',
        data: {
          id: 'uuid',
          name: 'Science',
          slug: 'science',
          parentId: null,
        },
      },
    },
  })
  @ApiResponse({ status: 404, description: 'Category not found' })
  findOne(@Param('slug') slug: string) {
    return this.categoriesService.findBySlug(slug);
  }
}
