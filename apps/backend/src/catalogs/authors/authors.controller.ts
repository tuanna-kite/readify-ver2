import {
  Body,
  Controller,
  Get,
  HttpStatus,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { AuthorsService } from './providers/authors.service';
import { CreateAuthorDto } from './dto/create-author.dto';
import { Author } from './entities/author.entity';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
  ApiBearerAuth,
  ApiQuery,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../../identity/auth/guards/jwt-auth.guard';
import { PaginationOptionsDto } from '../../common/dto/pagination-options.dto';
import { IPaginationResult } from '../../common/interfaces/pagination-result.interface';
import { FilterAuthorDto } from './dto/filter-author.dto';

@ApiTags('Authors')
@Controller('authors')
export class AuthorsController {
  constructor(private readonly authorsService: AuthorsService) {}

  /**
   * Creates a new author
   * @param createAuthorDto - Author data
   * @returns The created Author entity
   */
  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new author' })
  @ApiBody({ type: CreateAuthorDto })
  @ApiResponse({
    status: 201,
    description: 'Author created successfully',
    schema: {
      example: {
        status: 'success',
        message: 'Author created successfully',
        data: {
          id: 'uuid',
          name: 'J.K. Rowling',
          image: 'https://example.com/image.jpg',
          slug: 'jk-rowling',
          introduction: 'Author of the Harry Potter series',
          email: 'jk@example.com',
          facebookProfile: 'https://facebook.com/jk',
          youtubeProfile: 'https://youtube.com/jk',
        },
      },
    },
  })
  @ApiResponse({
    status: 409,
    description: 'Author with this slug already exists',
  })
  public create(@Body() createAuthorDto: CreateAuthorDto): Promise<Author> {
    return this.authorsService.createOne(createAuthorDto);
  }

  /**
   * Retrieves a paginated list of authors
   *
   * @param paginationDto - Pagination parameters
   * @param filterDto - Filter criteria
   * @returns Paginated result containing authors and metadata
   */
  @Get('paginate')
  @ApiOperation({
    summary: 'Get paginated authors',
    description:
      'Retrieves a paginated list of authors with filtering options.',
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
    description: 'Paginated list of authors',
    schema: {
      properties: {
        items: {
          type: 'array',
          items: { $ref: '#/components/schemas/Author' },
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
    @Query() filterDto: FilterAuthorDto,
  ): Promise<IPaginationResult<Author>> {
    const { page = 1, limit = 10 } = paginationDto;
    return this.authorsService.paginate({ page, limit }, filterDto);
  }

  /**
   * Retrieves an author by their slug
   * @param slug - Unique slug identifier
   * @returns The Author entity
   */
  @Get('slug/:slug')
  @ApiOperation({ summary: 'Get author by slug' })
  @ApiParam({ name: 'slug', description: 'Author slug' })
  @ApiResponse({
    status: 200,
    description: 'Author found',
    schema: {
      example: {
        status: 'success',
        message: 'Author retrieved successfully',
        data: {
          id: 'uuid',
          name: 'J.R.R. Tolkien',
          image: 'https://example.com/image.jpg',
          slug: 'jrr-tolkien',
          introduction: 'Author of The Lord of the Rings',
        },
      },
    },
  })
  @ApiResponse({ status: 404, description: 'Author not found' })
  public async getOne(@Param('slug') slug: string): Promise<Author> {
    return this.authorsService.findBySlug(slug);
  }
}
