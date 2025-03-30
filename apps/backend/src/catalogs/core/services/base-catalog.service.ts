import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ICatalogEntity } from '../interfaces/calalog-entity.interface';
import {
  BaseCatalogCreateDto,
  BaseCatalogFilterDto,
} from '../dto/base-catalog.dto';
import { CatalogHelperService } from './catalog-helper.service';
import {
  FindManyOptions,
  FindOneOptions,
  FindOptionsWhere,
  Like,
} from 'typeorm';
import { CatalogRepository } from '../repositories/catalog.repository';
import { BaseEntityService } from '../../../common/services/base-entity.service';

/**
 * Abstract base catalog service with common operations for catalog entities
 *
 * @template TEntity - The entity type that extends ICatalogEntity
 * @template TCreateDto - The DTO type for creating entities
 * @template TUpdateDto - The DTO type for updating entities
 * @template TFilterDto - The DTO type for filtering entities
 * @template TRepository - The repository type that extends BaseEntity
 */
@Injectable()
export abstract class BaseCatalogService<
  TEntity extends ICatalogEntity,
  TCreateDto extends BaseCatalogCreateDto,
  TUpdateDto extends Partial<TCreateDto>,
  TFilterDto extends BaseCatalogFilterDto,
  TRepository extends CatalogRepository<TEntity>,
> extends BaseEntityService<
  TEntity,
  TCreateDto,
  TUpdateDto,
  TFilterDto,
  TRepository
> {
  /**
   * Creates a new instance of BaseCatalogService
   *
   * @param repository - The repository for the entity
   * @param catalogHelper - The catalog helper service
   * @param entityName - The name of the entity (for error messages)
   */
  protected constructor(
    protected readonly repository: TRepository,
    protected readonly catalogHelper: CatalogHelperService,
    protected readonly entityName: string,
  ) {
    super(repository, entityName);
  }

  /**
   * Creates and validates a slug for a catalog entity
   *
   * @param name - The name to generate slug from
   * @param providedSlug - Optional pre-defined slug
   * @returns Promise resolving to a unique slug
   */
  protected async createSlug(
    name: string,
    providedSlug?: string,
  ): Promise<string> {
    // Use provided slug if available
    if (providedSlug) {
      const existing = await this.repository.findBySlug(providedSlug);
      if (existing) {
        throw new ConflictException(
          `${this.entityName} with slug '${providedSlug}' already exists`,
        );
      }
      return providedSlug;
    }

    return this.catalogHelper.generateSlug(name, async (slug) => {
      return !!(await this.repository.findBySlug(slug));
    });
  }

  /**
   * Creates search-specific find options
   *
   * @param searchTerm - The term to search for
   * @returns FindManyOptions optimized for search
   */
  protected createSearchOptions(searchTerm: string): FindManyOptions<TEntity> {
    // Override in child classes for entity-specific search implementation
    return {
      relations: this.getRelations(),
      // Default implementation searches only in name
      where: {
        name: Like(`%${searchTerm}%`),
      } as FindOptionsWhere<TEntity>,
    };
  }

  /**
   * Get entity by slug
   *
   * @param slug - Entity slug
   * @param options - Optional TypeORM find options
   * @returns Promise resolving to entity
   * @throws NotFoundException if entity not found
   */
  async findBySlug(
    slug: string,
    options?: FindOneOptions<TEntity>,
  ): Promise<TEntity> {
    try {
      const findOptions = this.createFindOneOptions(options);
      return await this.repository.findBySlugOrFail(slug, findOptions);
    } catch (error) {
      console.log(error);
      throw new NotFoundException(
        `${this.entityName} with slug '${slug}' not found`,
      );
    }
  }
}
