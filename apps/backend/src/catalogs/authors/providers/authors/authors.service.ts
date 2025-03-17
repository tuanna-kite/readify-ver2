import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateAuthorDto } from '../../dto/create-author.dto';
import { Author } from '../../author.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class AuthorsService {
  constructor(
    @InjectRepository(Author)
    private readonly repository: Repository<Author>,
  ) {}

  async create(createAuthorDto: CreateAuthorDto): Promise<Author> {
    // Check existing
    const existingAuthor = await this.repository.findOneBy({
      slug: createAuthorDto.slug,
    });

    if (existingAuthor) {
      throw new ConflictException();
    }

    const author = this.repository.create(createAuthorDto);
    return await this.repository.save(author);
  }

  async findOneBySlug(slug: string): Promise<Author> {
    const author = await this.repository.findOneBy({ slug });

    if (!author) {
      throw new NotFoundException('No such author');
    }

    return author;
  }
}
