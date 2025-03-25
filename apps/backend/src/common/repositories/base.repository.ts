import {
  DeepPartial,
  EntityManager,
  FindManyOptions,
  FindOneOptions,
  FindOptionsWhere,
  In,
  Repository,
  SelectQueryBuilder,
} from 'typeorm';
import { PaginationService } from '../services/pagination.service';
import { QueryDeepPartialEntity } from 'typeorm/query-builder/QueryPartialEntity';
import { Request } from 'express';
import {
  IPaginationOptions,
  IPaginationResult,
} from '../interfaces/pagination-result.interface';
import { TypeOrmPaginationHelper } from '../helpers/typeorm-pagination.helper';
import {
  EntityCreationException,
  EntityDeletionException,
  EntityNotFoundException,
  EntityUpdateException,
  RepositoryException,
} from '../exceptions/repository.exception';
import { InjectRepository } from '@nestjs/typeorm';

export interface IBaseEntity {
  id: string | number;
}

export interface ISoftDeletableEntity {
  deletedAt?: Date | null;
}

/**
 * Abstract base repository class that provides common CRUD operations and pagination
 * functionality for entities.
 *
 * @template T - Entity type that extends IBaseEntity interface
 */
export abstract class BaseRepository<T extends IBaseEntity> {
  /**
   * The name of the entity type, used in error messages
   */
  protected entityName: string;

  /**
   * Creates a new instance of the BaseEntity class.
   *
   * @param repository - TypeORM repository instance for entity type T
   * @param paginationService - Service for handling pagination operations
   * @param entityName - Optional name of the entity type
   */
  protected constructor(
    protected readonly repository: Repository<T>,
    protected readonly paginationService: PaginationService,
    entityName?: string,
  ) {
    this.entityName = entityName || repository.metadata.name || 'Entity';
  }

  /**
   * Retrieves all entities matching the provided options.
   *
   * @param options - TypeORM find options to filter, sort, and include relations
   * @returns Promise resolving to an array of entity instances
   *
   * @example
   * // Find all active products with author relation
   * const products = await productRepository.findAll({
   *   where: { isActive: true },
   *   relations: ['author']
   * });
   */
  async findAll(options?: FindManyOptions): Promise<T[]> {
    return this.repository.find(options);
  }

  /**
   * Finds all entities including soft-deleted ones.
   *
   * @param options - Optional TypeORM find options
   * @returns Promise resolving to an array of entities
   */
  async findAllWithDeleted(options?: FindManyOptions<T>): Promise<T[]> {
    return this.repository.find({
      ...options,
      withDeleted: true,
    } as FindManyOptions<T>);
  }

  /**
   * Finds a single entity by its unique identifier.
   *
   * @param id - The unique identifier of the entity
   * @param options - Optional TypeORM find one options
   * @returns Promise resolving to the entity or null if not found
   *
   * @example
   * const product = await productRepository.findById('123e4567-e89b-12d3-a456-426614174000');
   */
  async findById(
    id: string,
    options: FindOneOptions<T> = {},
  ): Promise<T | null> {
    const { where, ...others } = options;
    // Use type assertion to ensure proper typing with TypeORM's FindOptionsWhere
    return this.repository.findOne({
      where: { id, ...where } as FindOptionsWhere<T>,
      ...others,
    });
  }

  /**
   * Finds a single entity by ID and throws exception if not found.
   *
   * @param id - Entity ID
   * @param options - Optional TypeORM find one options
   * @returns Promise resolving to the entity
   * @throws EntityNotFoundException if entity not found
   */
  async findByIdOrFail(id: string, options?: FindOneOptions<T>): Promise<T> {
    const entity = await this.findById(id, options);
    if (!entity) {
      throw new EntityNotFoundException(this.entityName, 'id', id);
    }
    return entity;
  }

  /**
   * Finds entities by IDs.
   *
   * @param ids - Array of entity IDs
   * @param options - Optional TypeORM find options
   * @returns Promise resolving to an array of found entities
   */
  async findByIds(ids: string[], options?: FindManyOptions<T>): Promise<T[]> {
    return this.repository.find({
      ...options,
      where: {
        id: In(ids),
        ...(options?.where ? options.where : {}),
      } as FindOptionsWhere<T>,
    });
  }

  /**
   * Finds entities by Slugs.
   *
   * @param slugs - Array of entity slugs
   * @param options - Optional TypeORM find options
   * @returns Promise resolving to an array of found entities
   */
  async findBySlugs(
    slugs: string[],
    options?: FindManyOptions<T>,
  ): Promise<T[]> {
    return this.repository.find({
      ...options,
      where: {
        id: In(slugs),
        ...(options?.where ? options.where : {}),
      } as FindOptionsWhere<T>,
    });
  }

  /**
   * Finds entities by a specific field value.
   *
   * @param field - The field to filter by
   * @param value - The value to filter for
   * @param options - Optional TypeORM find many options
   * @returns Promise resolving to matching entities
   */
  async findByField<K extends keyof T>(
    field: K,
    value: T[K],
    options?: FindManyOptions<T>,
  ): Promise<T[]> {
    const where: FindOptionsWhere<T> = {
      [field]: value,
    } as FindOptionsWhere<T>;

    return this.repository.find({ where, ...options });
  }

  /**
   * Creates a new entity instance and persists it to the database.
   *
   * @param data - Object containing the entity properties to set
   * @returns Promise resolving to the newly created and persisted entity
   *
   * @example
   * const newProduct = await productRepository.create({
   *   title: 'New Product',
   *   price: 29.99,
   *   author: { id: 'author-uuid' }
   * });
   */
  async createOne(data: DeepPartial<T>): Promise<T> {
    try {
      const entity = this.repository.create(data);
      return await this.repository.save(entity);
    } catch (error: unknown) {
      throw new EntityCreationException(
        this.entityName,
        error instanceof Error ? error : new Error(String(error)),
      );
    }
  }

  /**
   * Creates multiple entities in a single operation.
   *
   * @param dataArray - Array of partial entity data for creation
   * @returns Promise resolving to an array of created entities
   * @throws EntityCreationException if creation fails
   */
  async createMany(dataArray: DeepPartial<T>[]): Promise<T[]> {
    try {
      const entities = this.repository.create(dataArray);
      return await this.repository.save(entities);
    } catch (error) {
      throw new EntityCreationException(
        this.entityName,
        error instanceof Error ? error : new Error(String(error)),
      );
    }
  }

  /**
   * Updates an entity by ID.
   *
   * @param id - Entity ID
   * @param data - Partial entity data for update
   * @returns Promise resolving to the updated entity
   * @throws EntityNotFoundException if entity not found
   * @throws EntityUpdateException if update fails
   */
  async update(id: string, data: QueryDeepPartialEntity<T>): Promise<T> {
    try {
      // Ensure entity exists
      await this.findByIdOrFail(id);

      // Perform update
      const updateResult = await this.repository.update(id, data);

      if (updateResult.affected === 0) {
        throw new EntityNotFoundException(this.entityName, 'id', id);
      }

      // Return updated entity
      return await this.findByIdOrFail(id);
    } catch (error) {
      if (error instanceof EntityNotFoundException) {
        throw error;
      }
      throw new EntityUpdateException(
        this.entityName,
        id,
        error instanceof Error ? error : new Error(String(error)),
      );
    }
  }

  /**
   * Updates multiple entities by IDs with corresponding data.
   *
   * @param updates - Array of update objects containing ID and data
   * @returns Promise resolving to an array of updated entities
   * @throws RepositoryException if bulk update fails
   */
  async updateMany(
    updates: Array<{ id: string; data: QueryDeepPartialEntity<T> }>,
  ): Promise<T[]> {
    // Use transaction to ensure atomicity
    const queryRunner = this.repository.manager.connection.createQueryRunner();

    try {
      await queryRunner.connect();
      await queryRunner.startTransaction();

      const updatedEntities: T[] = [];

      // Process each update
      for (const { id, data } of updates) {
        // Define type-safe options
        type EntityClass = new (...args: any[]) => T;
        const entityClass = this.repository.target as EntityClass;

        await queryRunner.manager.update(entityClass, id, data);

        const updatedEntity = await queryRunner.manager.findOne(entityClass, {
          where: { id } as FindOptionsWhere<T>,
        });

        if (updatedEntity) {
          updatedEntities.push(updatedEntity);
        }
      }

      await queryRunner.commitTransaction();

      return updatedEntities;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw new RepositoryException(
        `Failed to bulk update ${this.entityName}: ${error instanceof Error ? error.message : String(error)}`,
        this.entityName,
      );
    } finally {
      await queryRunner.release();
    }
  }

  /**
   * Retrieves entities with pagination support.
   *
   * @param options - TypeORM find options to filter, sort, and include relations
   * @param paginationOptions - Options for pagination (page, limit, sorting)
   * @param request - Optional Express request object for generating navigation links
   * @returns Promise resolving to a paginated result containing items and metadata
   *
   * @example
   * const paginatedProducts = await productRepository.findWithPagination(
   *   { where: { isActive: true }, relations: ['author'] },
   *   { page: 2, limit: 10, sortBy: 'createdAt', sortOrder: 'DESC' },
   *   request
   * );
   */
  async findWithPagination(
    options: FindManyOptions<T>,
    paginationOptions: IPaginationOptions = {},
    request?: Request,
  ): Promise<IPaginationResult<T>> {
    // Extract pagination parameters with defaults
    const { page = 1, limit = 10 } = paginationOptions;

    // Apply pagination to find options
    const paginatedOptions: FindManyOptions<T> = {
      ...options,
      skip: (page - 1) * limit, // Calculate offset based on page number
      take: limit, // Limit the number of items returned
    };

    // Execute query with count to get both items and total count
    const [items, count] = await this.repository.findAndCount(paginatedOptions);

    // Create and return the paginated result with metadata and optional links
    return this.paginationService.createPaginatedResult(
      items,
      count,
      page,
      limit,
      request,
    );
  }

  /**
   * Applies pagination to a TypeORM query builder with support for sorting and filtering.
   * Useful for complex queries that can't be expressed with simple find options.
   *
   * @param queryBuilder - TypeORM SelectQueryBuilder instance
   * @param paginationOptions - Options for pagination (page, limit, sorting)
   * @param allowedSortFields - Array of field names that are allowed for sorting
   * @param defaultSortField - Default field to sort by if none is specified
   * @param request - Optional Express request object for generating navigation links
   * @returns Promise resolving to a paginated result containing items and metadata
   *
   * @example
   * const queryBuilder = this.createQueryBuilder('product')
   *   .leftJoinAndSelect('product.author', 'author')
   *   .where('product.price > :minPrice', { minPrice: 20 });
   *
   * const paginatedResult = await this.paginateQueryBuilder(
   *   queryBuilder,
   *   { page: 1, limit: 20, sortBy: 'price', sortOrder: 'ASC' },
   *   ['title', 'price', 'createdAt'],
   *   'createdAt',
   *   request
   * );
   */
  async paginateQueryBuilder(
    queryBuilder: SelectQueryBuilder<T>,
    paginationOptions: IPaginationOptions = {},
    allowedSortFields: string[] = [],
    defaultSortField: string = 'createdAt',
    request?: Request,
  ): Promise<IPaginationResult<T>> {
    // Extract pagination parameters with defaults
    const { page = 1, limit = 10 } = paginationOptions;

    // Apply sorting to the query builder
    const sortedQueryBuilder = TypeOrmPaginationHelper.sort(
      queryBuilder, // The query builder to apply sorting to
      paginationOptions, // Pagination options containing sort parameters
      allowedSortFields, // Fields that are allowed to be sorted
      defaultSortField, // Default field to sort by if none specified
      queryBuilder.alias, // The alias of the main entity in the query
    );

    // Execute the paginated query to get both items and total count
    const [items, count] = await TypeOrmPaginationHelper.executePaginatedQuery(
      sortedQueryBuilder,
      paginationOptions,
    );

    // Create and return the paginated result with metadata and optional links
    return this.paginationService.createPaginatedResult(
      items,
      count,
      page,
      limit,
      request,
    );
  }

  /**
   * Deletes an entity by ID.
   *
   * @param id - Entity ID
   * @returns Promise resolving to boolean indicating success
   * @throws EntityNotFoundException if entity not found
   * @throws EntityDeletionException if deletion fails
   */
  async delete(id: string): Promise<boolean> {
    try {
      // Ensure entity exists
      await this.findByIdOrFail(id);

      // Perform delete
      const deleteResult = await this.repository.delete(id);

      if (deleteResult.affected === 0) {
        throw new EntityNotFoundException(this.entityName, 'id', id);
      }

      return true;
    } catch (error) {
      if (error instanceof EntityNotFoundException) {
        throw error;
      }
      throw new EntityDeletionException(
        this.entityName,
        id,
        error instanceof Error ? error : new Error(String(error)),
      );
    }
  }

  /**
   * Deletes multiple entities by IDs.
   *
   * @param ids - Array of entity IDs to delete
   * @returns Promise resolving to boolean indicating success
   * @throws EntityDeletionException if deletion fails
   */
  async deleteMany(ids: string[]): Promise<boolean> {
    try {
      const deleteResult = await this.repository.delete(ids);
      return (deleteResult.affected ?? 0) > 0;
    } catch (error) {
      throw new EntityDeletionException(
        this.entityName,
        ids.join(', '),
        error instanceof Error ? error : new Error(String(error)),
      );
    }
  }

  /**
   * Type guard to check if an entity supports soft deletion.
   *
   * @param entity - The entity to check
   * @returns True if entity implements ISoftDeletableEntity
   */
  private isSoftDeletable(entity: unknown): entity is T & ISoftDeletableEntity {
    return (
      typeof entity === 'object' && entity !== null && 'deletedAt' in entity
    );
  }

  /**
   * Soft deletes an entity by setting its deletedAt timestamp.
   * Only works for entities that implement ISoftDeletableEntity.
   *
   * @param id - Entity ID
   * @returns Promise resolving to the soft-deleted entity
   * @throws EntityNotFoundException if entity not found
   * @throws RepositoryException if entity doesn't support soft delete
   * @throws EntityDeletionException if soft deletion fails
   */
  async softDelete(id: string): Promise<T> {
    try {
      // Ensure entity exists
      const entity = await this.findByIdOrFail(id);

      // Type guard to check if entity supports soft delete
      if (!this.isSoftDeletable(entity)) {
        throw new RepositoryException(
          `${this.entityName} does not support soft delete`,
          this.entityName,
        );
      }

      // Create a type-safe partial update object
      const updateData = {
        deletedAt: new Date(),
      } as unknown as QueryDeepPartialEntity<T>;

      // Set deletedAt timestamp
      const updateResult = await this.repository.update(id, updateData);

      if (updateResult.affected === 0) {
        throw new EntityNotFoundException(this.entityName, 'id', id);
      }

      return entity;
    } catch (error) {
      if (
        error instanceof EntityNotFoundException ||
        error instanceof RepositoryException
      ) {
        throw error;
      }
      throw new EntityDeletionException(
        this.entityName,
        id,
        error instanceof Error ? error : new Error(String(error)),
      );
    }
  }

  /**
   * Restores a soft-deleted entity by clearing its deletedAt timestamp.
   *
   * @param id - Entity ID
   * @returns Promise resolving to the restored entity
   * @throws EntityNotFoundException if entity not found
   * @throws RepositoryException if entity doesn't support soft delete or restore fails
   */
  async restore(id: string): Promise<T> {
    try {
      const queryRunner =
        this.repository.manager.connection.createQueryRunner();

      try {
        await queryRunner.connect();
        await queryRunner.startTransaction();

        // Define type-safe options for finding with deleted
        type EntityClass = new (...args: any[]) => T;
        const entityClass = this.repository.target as EntityClass;

        // Get entity with withDeleted option using type-safe approach
        const entity = await queryRunner.manager.findOne(entityClass, {
          where: { id } as FindOptionsWhere<T>,
          withDeleted: true,
        });

        if (!entity) {
          throw new EntityNotFoundException(this.entityName, 'id', id);
        }

        // Type guard to check if entity supports soft delete
        if (!this.isSoftDeletable(entity)) {
          throw new RepositoryException(
            `${this.entityName} does not support soft delete`,
            this.entityName,
          );
        }

        // Clear deletedAt timestamp with proper typing
        entity.deletedAt = null;

        // Save the entity
        await queryRunner.manager.save(entity);
        await queryRunner.commitTransaction();

        return entity;
      } catch (error) {
        await queryRunner.rollbackTransaction();
        throw error;
      } finally {
        await queryRunner.release();
      }
    } catch (error) {
      if (
        error instanceof EntityNotFoundException ||
        error instanceof RepositoryException
      ) {
        throw error;
      }
      throw new RepositoryException(
        `Failed to restore ${this.entityName} with id ${id}: ${error instanceof Error ? error.message : String(error)}`,
        this.entityName,
      );
    }
  }

  /**
   * Counts entities with optional filtering.
   *
   * @param options - Optional TypeORM find options
   * @returns Promise resolving to entity count
   */
  async count(options?: FindManyOptions<T>): Promise<number> {
    return this.repository.count(options);
  }

  /**
   * Executes a repository operation within a provided transaction.
   *
   * @param manager - EntityManager for the transaction
   * @param operation - Function that performs repository operations
   * @returns Promise resolving to the operation result
   */
  async withTransaction<R>(
    manager: EntityManager,
    operation: (repository: Repository<T>) => Promise<R>,
  ): Promise<R> {
    // Type-safe repository creation
    type EntityClass = new (...args: any[]) => T;
    const entityClass = this.repository.target as EntityClass;

    // Get repository instance that uses the provided EntityManager
    const transactionalRepository = manager.getRepository<T>(entityClass);

    // Execute the operation with the transactional repository
    return operation(transactionalRepository);
  }
}
