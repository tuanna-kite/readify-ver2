import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateAuthorDto } from '../dto/create-author.dto';
import { Author } from '../author.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class AuthorsService {
  constructor(
    @InjectRepository(Author)
    private readonly repository: Repository<Author>,
  ) {}

  /**
   * Creates a new author entry in the database.
   *
   * @param createAuthorDto - Data required to create the author
   * @returns The created Author entity
   * @throws ConflictException - If the slug is already taken
   */
  async create(createAuthorDto: CreateAuthorDto): Promise<Author> {
    const existingAuthor = await this.repository.findOneBy({
      slug: createAuthorDto.slug,
    });

    if (existingAuthor) {
      throw new ConflictException('Author with this slug already exists.');
    }

    const author = this.repository.create(createAuthorDto);
    return await this.repository.save(author);
  }

  /**
   * Finds an author by slug.
   *
   * @param slug - Unique slug of the author
   * @returns The Author entity if found
   * @throws NotFoundException - If no author with the given slug exists
   */
  async findOneBySlug(slug: string): Promise<Author> {
    const author = await this.repository.findOneBy({ slug });

    if (!author) {
      throw new NotFoundException('Author not found.');
    }

    return author;
  }

  async findAll(): Promise<Author[]> {
    return await this.repository.find({
      select: {
        id: true,
        name: true,
        slug: true,
        email: true,
        introduction: true,
        facebookProfile: true,
        youtubeProfile: true,
        products: { id: true, title: true },
      },
      relations: ['products'],
    });
  }
}
