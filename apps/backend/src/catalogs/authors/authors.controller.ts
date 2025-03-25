import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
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
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../../identity/auth/guards/jwt-auth.guard';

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
   * Get all authors (with optional filtering in the future)
   */
  @Get()
  @ApiOperation({ summary: 'Get all authors' })
  @ApiResponse({
    status: 200,
    description: 'List of authors',
    schema: {
      example: {
        status: 'success',
        message: 'Authors retrieved successfully',
        data: [
          {
            id: 'uuid',
            name: 'George Orwell',
            slug: 'george-orwell',
            introduction: 'Author of 1984 and Animal Farm',
          },
        ],
      },
    },
  })
  async getAll(): Promise<Author[]> {
    // TODO: Future enhancement: add filters, pagination, etc.
    return this.authorsService.findAll(); // Placeholder or call service when ready
  }

  /**
   * Retrieves an author by their slug
   * @param slug - Unique slug identifier
   * @returns The Author entity
   */
  @Get(':slug')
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
