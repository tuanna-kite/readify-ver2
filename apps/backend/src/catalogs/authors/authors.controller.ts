import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { AuthorsService } from './providers/authors/authors.service';
import { CreateAuthorDto } from './dto/create-author.dto';
import { Author } from './author.entity';

@Controller('authors')
export class AuthorsController {
  constructor(private readonly authorsService: AuthorsService) {}

  /**
   * Create new author
   * @param {CreateAuthorDto} createAuthorDto
   * @return {Promise<Author>}
   */
  @Post()
  public create(@Body() createAuthorDto: CreateAuthorDto): Promise<Author> {
    return this.authorsService.create(createAuthorDto);
  }

  /**
   * TODO: Get all authors with filter
   */
  @Get()
  public async getAll() {}

  /**
   * Get author by slug
   */
  @Get(':slug')
  public async getOne(@Param('slug') slug: string) {
    return this.authorsService.findOneBySlug(slug);
  }
}
