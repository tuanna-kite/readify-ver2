import { ObjectLiteral, SelectQueryBuilder } from 'typeorm';
import { IPaginationOptions } from '../interfaces/pagination-result.interface';

/**
 * Helper class for TypeORM pagination
 */
export class TypeOrmPaginationHelper {
  /**
   * Appplies pagination to a TypeORM query builder
   * @param queryBuiler
   * @param options
   */
  static paginate<T extends ObjectLiteral>(
    queryBuiler: SelectQueryBuilder<T>,
    options: IPaginationOptions,
  ): SelectQueryBuilder<T> {
    const { page = 1, limit = 10 } = options;

    // Calculate offset
    const offset = (page - 1) * limit;

    // Apply pagination
    return queryBuiler.skip(offset).take(limit);
  }

  /**
   * Applies sorting to a TypeORM query builder
   */
  static sort<T extends ObjectLiteral>(
    queryBuilder: SelectQueryBuilder<T>,
    options: IPaginationOptions,
    allowedSortFields: string[],
    defaultSortField: string = 'createdAt',
    entityAlias: string = 'entity',
  ): SelectQueryBuilder<T> {
    const { sortBy, sortOrder } = options;

    // Validate sort field
    let validSortField: string = defaultSortField;
    if (sortBy && allowedSortFields.includes(sortBy)) {
      validSortField = sortBy;
    }

    // validate sort order
    const validSortOrder = sortOrder === 'ASC' ? 'ASC' : 'DESC';

    // Apply sorting
    return queryBuilder.orderBy(
      `${entityAlias}.${validSortField}`,
      validSortOrder,
    );
  }

  static async executePaginatedQuery<T extends ObjectLiteral>(
    queryBuilder: SelectQueryBuilder<T>,
    options: IPaginationOptions,
  ): Promise<[T[], number]> {
    const paginatedQuery = this.paginate(queryBuilder, options);

    // Clone query builder and remove pagination and ordering for count query
    const countQueryBuilder = queryBuilder
      .clone()
      .skip(undefined)
      .take(undefined)
      .orderBy({});

    // Execute count query
    const count = await countQueryBuilder.getCount();

    // Execute paginated query
    const items = await paginatedQuery.getMany();

    return [items, count];
  }
}
