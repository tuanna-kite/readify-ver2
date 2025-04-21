import { Injectable } from '@nestjs/common';
import { Request } from 'express';
import * as qs from 'qs';
import {
  IPaginationLinks,
  IPaginationMeta,
  IPaginationResult,
} from '../interfaces/pagination-result.interface';

/**
 * Service responsible for handling pagination-related operations.
 * Provides methods for creating pagination metadata, links, and results.
 */
@Injectable()
export class PaginationService {
  /**
   * Generates a URL with the specified page number in the query parameters.
   *
   * @param baseUrl - The base URL without query parameters (e.g., "https://api.example.com/products")
   * @param page - The page number to include in the query
   * @param query - Optional query parameters (either as a string or parsed query object)
   * @returns A formatted URL with the page parameter added (e.g., "https://api.example.com/products?page=2")
   *
   * @example
   * // Returns "https://api.example.com/products?category=books&page=2"
   * getUrlForPage("https://api.example.com/products", 2, "category=books")
   */
  getUrlForPage(
    baseUrl: string,
    page: number,
    query?: string | qs.ParsedQs,
  ): string {
    // Initialize empty parsed query object
    let parsedQueryString: qs.ParsedQs = {};

    // Parse query string if provided as string
    if (query && typeof query === 'string') {
      parsedQueryString = qs.parse(query);
    } else if (query) {
      // Otherwise use the query object directly
      parsedQueryString = query as qs.ParsedQs;
    }

    // Add page to query parameters and stringify
    const queryWithPage = qs.stringify({ ...parsedQueryString, page });

    // Return complete URL with query parameters
    return `${baseUrl}?${queryWithPage}`;
  }

  /**
   * Creates pagination metadata based on the current page, items per page, and total items.
   * Calculates derived values like total pages and navigation state.
   *
   * @param page - Current page number (1-based)
   * @param limit - Maximum number of items per page
   * @param total - Total number of items across all pages
   * @returns Pagination metadata object containing page info and navigation state
   *
   * @example
   * // Returns { limit: 10, total: 45, page: 2, totalPages: 5, hasNextPage: true, hasPreviousPage: true }
   * createMeta(2, 10, 45)
   */
  createMeta(page: number, limit: number, total: number): IPaginationMeta {
    // Calculate total pages (ceiling to ensure we include partial pages)
    const totalPages = Math.ceil(total / limit);

    // Return complete metadata object
    return {
      limit, // Items per page
      total, // Total items count
      page, // Current page number
      totalPages, // Total number of pages
      hasNextPage: page < totalPages, // Whether there are more pages after this one
      hasPreviousPage: page > 1, // Whether there are pages before this one
    };
  }

  /**
   * Generates navigation links for pagination based on the current request and pagination metadata.
   * Creates URLs for first, previous, current, next, and last pages as appropriate.
   *
   * @param request - Express request object containing protocol, host, path, and query data
   * @param meta - Pagination metadata from createMeta()
   * @returns Object containing navigation links for pagination
   *
   * @example
   * // Returns links object with URLs for current, first, last, previous, and next pages
   * createLinks(request, { page: 2, totalPages: 5, ... })
   */
  createLinks(request: Request, meta: IPaginationMeta): IPaginationLinks {
    const { page, totalPages } = meta;

    // Construct the base URL from the request (protocol + host + path)
    const baseUrl = `${request.protocol}://${request.get('host')}${request.path}`;

    // Initialize links object with current page URL
    const links: IPaginationLinks = {
      current: this.getUrlForPage(baseUrl, page, request.query),
    };

    // Only add navigation links if there are pages
    if (totalPages > 0) {
      // Always add first and last page links
      links.first = this.getUrlForPage(baseUrl, 1, request.query);
      links.last = this.getUrlForPage(baseUrl, totalPages, request.query);

      // Add previous page link if not on first page
      if (page > 1) {
        links.previous = this.getUrlForPage(baseUrl, page - 1, request.query);
      }

      // Add next page link if not on last page
      if (page < totalPages) {
        links.next = this.getUrlForPage(baseUrl, page + 1, request.query);
      }
    }

    return links;
  }

  /**
   * Creates a complete paginated result combining items, metadata, and optional navigation links.
   * This is the main method to generate a standardized pagination response for API endpoints.
   *
   * @param items - Array of items for the current page
   * @param total - Total number of items across all pages
   * @param page - Current page number (1-based)
   * @param limit - Maximum number of items per page
   * @param request - Optional Express request object (required for generating navigation links)
   * @returns Complete pagination result with items, metadata, and optional links
   *
   * @example
   * // Returns paginated result for products with metadata and links
   * createPaginatedResult(products, 45, 2, 10, request)
   */
  createPaginatedResult<T>(
    items: T[],
    total: number,
    page: number,
    limit: number,
    request?: Request,
  ): IPaginationResult<T> {
    // Generate pagination metadata
    const meta = this.createMeta(page, limit, total);

    // Create the base result object with items and metadata
    const result: IPaginationResult<T> = {
      items,
      meta,
    };

    // Add navigation links if request object is provided
    if (request) {
      result.links = this.createLinks(request, meta);
    }

    return result;
  }
}
