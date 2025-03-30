import { CatalogRepository } from '../../core/repositories/catalog.repository';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginationService } from '../../../common/services/pagination.service';
import { Series } from '../entities/series.entity';

export class SeriesRepository extends CatalogRepository<Series> {
  constructor(
    @InjectRepository(Series)
    repository: Repository<Series>,
    paginationService: PaginationService,
  ) {
    super(repository, paginationService, 'Series');
  }
}
