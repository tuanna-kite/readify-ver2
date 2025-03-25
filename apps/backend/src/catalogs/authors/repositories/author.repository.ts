import { CatalogRepository } from '../../core/repositories/catalog.repository';
import { Author } from '../entities/author.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginationService } from '../../../common/services/pagination.service';

export class AuthorRepository extends CatalogRepository<Author> {
  constructor(
    @InjectRepository(Author)
    repository: Repository<Author>,
    paginationService: PaginationService,
  ) {
    super(repository, paginationService, 'Author');
  }
}
