import { CatalogRepository } from '../../core/repositories/catalog.repository';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginationService } from '../../../common/services/pagination.service';
import { Category } from '../entities/category.entity';

export class CategoryRepository extends CatalogRepository<Category> {
  constructor(
    @InjectRepository(Category)
    repository: Repository<Category>,
    paginationService: PaginationService,
  ) {
    super(repository, paginationService, 'Category');
  }
}
