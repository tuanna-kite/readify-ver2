import { FindOneOptions, FindOptionsWhere, Repository } from 'typeorm';
import { BaseRepository } from '../../../common/repositories/base.repository';
import { PaginationService } from '../../../common/services/pagination.service';
import { ICatalogEntity } from '../interfaces/calalog-entity.interface';
import { EntityNotFoundException } from '../../../common/exceptions/repository.exception';

export abstract class CatalogRepository<
  T extends ICatalogEntity,
> extends BaseRepository<T> {
  protected constructor(
    repository: Repository<T>,
    paginationService: PaginationService,
    entityName: string,
  ) {
    super(repository, paginationService, entityName);
  }

  async findBySlug(
    slug: string,
    options?: FindOneOptions<T>,
  ): Promise<T | null> {
    return await this.repository.findOne({
      ...options,
      where: { slug, ...options?.where } as FindOptionsWhere<
        T & { slug: string }
      >,
    });
  }

  async findBySlugOrFail(
    slug: string,
    options?: FindOneOptions<T>,
  ): Promise<T> {
    const existed = await this.findBySlug(slug, options);
    if (!existed) {
      throw new EntityNotFoundException(this.entityName, 'slug', slug);
    }

    return existed;
  }
}
