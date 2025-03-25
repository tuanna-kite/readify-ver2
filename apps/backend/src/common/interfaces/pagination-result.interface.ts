/**
 * Interface for pagination metadata
 */
export interface IPaginationMeta {
  /**
   * Total number of items across all pages
   */
  total: number;

  /**
   * Current page number (1-based)
   */
  page: number;

  /**
   * Maximum number items per page
   */
  limit: number;

  /**
   * Total number of pages
   */
  totalPages: number;

  /**
   * Whether there is a next page available
   */
  hasNextPage: boolean;

  /**
   * Whether there is a previous page available
   */
  hasPreviousPage: boolean;
}

/**
 * Interface for pagination links
 */
export interface IPaginationLinks {
  /**
   * URL for the first page
   */
  first?: string;

  /**
   * URL for the last page
   */
  last?: string;

  /**
   * URL for the current page
   */
  current?: string;

  /**
   * URL for the next page
   */
  next?: string;

  /**
   * URL for the previous page
   */
  previous?: string;
}

/**
 * Generic interface for paginated results
 * @template T - The type of items being paginated
 */
export interface IPaginationResult<T> {
  items: T[];
  meta: IPaginationMeta;
  links?: IPaginationLinks;
}

/**
 * Interface for pagination options
 */
export interface IPaginationOptions {
  page?: number;

  limit?: number;

  sortBy?: string;

  sortOrder?: 'ASC' | 'DESC';
}
