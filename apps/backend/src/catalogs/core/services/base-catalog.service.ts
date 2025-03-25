import {
  BadRequestException,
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
  Between,
  FindManyOptions,
  FindOneOptions,
  LessThanOrEqual,
  MoreThanOrEqual,
  FindOptionsWhere,
  FindOptionsSelect,
  Like,
  FindOptionsOrder,
  FindOptionsWhereProperty,
} from 'typeorm';
import {
  IPaginationOptions,
  IPaginationResult,
} from '../../../common/interfaces/pagination-result.interface';
import { CatalogRepository } from '../repositories/catalog.repository';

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
  ) {}

  /**
   * Update entity
   */
  abstract updateOne(id: string, data: TUpdateDto): Promise<TEntity>;

  /**
   * Create entity
   */
  abstract createOne(data: TCreateDto): Promise<TEntity>;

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
   * Get all entities with optional filtering
   *
   * @param filterDto - Filter parameters
   * @returns Promise resolving to an array of entities
   */
  async findAll(filterDto?: TFilterDto): Promise<TEntity[]> {
    const options = this.createFindOptions(filterDto);
    return this.repository.findAll(options);
  }

  /**
   * Get entity by ID
   *
   * @param id - Entity ID
   * @param options - Optional TypeORM find options
   * @returns Promise resolving to entity
   * @throws NotFoundException if entity not found
   */
  async findById(
    id: string,
    options?: FindOneOptions<TEntity>,
  ): Promise<TEntity> {
    try {
      const findOptions = this.createFindOneOptions(options);
      return await this.repository.findByIdOrFail(id, findOptions);
    } catch (error) {
      console.log(error);
      throw new NotFoundException(
        `${this.entityName} with id '${id}' not found`,
      );
    }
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
   * Performs a comprehensive search across multiple entity fields
   *
   * @param searchTerm - The term to search for
   * @returns Promise resolving to an array of matching entities
   */
  async search(searchTerm: string): Promise<TEntity[]> {
    if (!searchTerm || searchTerm.trim().length < 2) {
      throw new BadRequestException(
        'Search term must be at least 2 characters',
      );
    }

    // Create search options with deeper relationships for better search
    const options = this.createSearchOptions(searchTerm);
    return this.repository.findAll(options);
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

  /**
   * Find multiple entities by their IDs
   *
   * @param ids - Array of entity IDs
   * @returns Promise resolving to array of entities
   * @throws BadRequestException if any ID is invalid
   */
  async findByIds(ids: string[]): Promise<TEntity[]> {
    const options = this.createFindOptions();
    const entities = await this.repository.findByIds(ids, options);

    if (entities.length !== ids.length) {
      throw new BadRequestException(
        `One or more ${this.entityName.toLowerCase()} IDs are invalid`,
      );
    }

    return entities;
  }

  /**
   * Get paginated entities
   *
   * @param paginationOptions - Pagination parameters
   * @param filterDto - Filter parameters
   * @returns Promise resolving to paginated result
   */
  async paginate(
    paginationOptions: IPaginationOptions,
    filterDto?: TFilterDto,
  ): Promise<IPaginationResult<TEntity>> {
    const options = this.createFindOptions(filterDto);
    return this.repository.findWithPagination(options, paginationOptions);
  }

  /**
   * Delete an entity
   *
   * @param id - Entity ID
   * @returns Promise resolving to boolean indicating success
   */
  async remove(id: string): Promise<boolean> {
    await this.findById(id);
    return this.repository.delete(id);
  }

  /**
   * Soft delete an entity
   *
   * @param id - Entity ID
   * @returns Promise resolving to the soft-deleted entity
   */
  async softDelete(id: string): Promise<TEntity> {
    await this.findById(id);
    return this.repository.softDelete(id);
  }

  /**
   * Restore a soft-deleted entity
   *
   * @param id - Entity ID
   * @returns Promise resolving to the restored entity
   */
  async restore(id: string): Promise<TEntity> {
    return this.repository.restore(id);
  }

  /**
   * Creates find options for querying multiple entities
   *
   * @param filterDto - Optional filter parameters
   * @returns FindManyOptions for TypeORM
   */
  protected createFindOptions(
    filterDto?: TFilterDto,
  ): FindManyOptions<TEntity> {
    if (!filterDto) {
      return this.getDefaultFindOptions();
    }

    const where: FindOptionsWhere<TEntity> = {};
    const options: FindManyOptions<TEntity> = { where };

    // Apply search if provided
    if (filterDto.search) {
      where.name = Like(`%${filterDto.search}%`) as FindOptionsWhereProperty<
        TEntity['name'],
        TEntity['name']
      >;
    }

    // Apply sorting if provided
    if (filterDto.sortBy) {
      options.order = {
        [filterDto.sortBy]: filterDto.sortOrder || 'ASC',
      } as FindOptionsOrder<TEntity>;
    } else {
      options.order = {
        createdAt: 'DESC',
      } as unknown as FindOptionsOrder<TEntity>;
    }

    // Add custom relations
    options.relations = this.getRelations();

    return this.customizeFilterOptions(options, filterDto);
  }

  /**
   * Creates find options for querying a single entity
   *
   * @param options - Optional base options
   * @returns FindOneOptions for TypeORM
   */
  protected createFindOneOptions(
    options?: FindOneOptions<TEntity>,
  ): FindOneOptions<TEntity> {
    return {
      ...this.getDefaultFindOneOptions(),
      ...options,
    };
  }

  /**
   * Get default find options for multiple entities
   *
   * @returns Default FindManyOptions
   */
  protected getDefaultFindOptions(): FindManyOptions<TEntity> {
    return {
      relations: this.getRelations(),
      select: this.getSelect(),
    };
  }

  /**
   * Get default find options for a single entity
   *
   * @returns Default FindOneOptions
   */
  protected getDefaultFindOneOptions(): FindOneOptions<TEntity> {
    return {
      relations: this.getRelations(),
      select: this.getSelect(),
    };
  }

  /**
   * Get entity relations to include in queries
   * Override in child classes to specify relations
   *
   * @returns Array of relation names
   */
  protected getRelations(): string[] {
    return [];
  }

  /**
   * Get entity relations to include in queries
   * Override in child classes to specify relations
   *
   * @returns Array of relation names
   */
  protected getSelect(): FindOptionsSelect<TEntity> {
    return {};
  }

  /**
   * Customize filter options based on filter DTO
   * Override in child classes to add custom filtering
   *
   * @param options - Base find options
   * @param filterDto - Filter parameters
   * @returns Customized FindManyOptions
   */
  protected customizeFilterOptions(
    options: FindManyOptions<TEntity>,
    filterDto: TFilterDto,
  ): FindManyOptions<TEntity> {
    console.log(filterDto);
    return options;
  }

  /**
   * Common handler for numeric range filtering (like price)
   *
   * @param where - Where clause to modify
   * @param fieldName - Field name to filter
   * @param min - Minimum value
   * @param max - Maximum value
   */
  protected applyRangeFilter(
    where: FindOptionsWhere<TEntity>,
    fieldName: string,
    min?: number,
    max?: number,
  ): void {
    if (min !== undefined && max !== undefined) {
      where[fieldName] = Between(min, max);
    } else if (min !== undefined) {
      where[fieldName] = MoreThanOrEqual(min);
    } else if (max !== undefined) {
      where[fieldName] = LessThanOrEqual(max);
    }
  }
}
