import { CatalogRepository } from '../../core/repositories/catalog.repository';
import { Repository } from 'typeorm';
import { PaginationService } from '../../../common/services/pagination.service';
import { Bundle } from '../entites/bundle.entity';

export class BundleRepository extends CatalogRepository<Bundle> {
  constructor(
    repository: Repository<Bundle>,
    paginationService: PaginationService,
  ) {
    super(repository, paginationService, 'Bundle');
  }
}
