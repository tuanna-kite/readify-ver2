// src/common/decorators/api-paginated-response.decorator.ts

import { Type, applyDecorators } from '@nestjs/common';
import { ApiExtraModels, ApiOkResponse, getSchemaPath } from '@nestjs/swagger';

/**
 * Swagger decorator for paginated responses
 * @param model The model class that is being paginated
 */
export const ApiPaginatedResponse = <TModel extends Type<any>>(
  model: TModel,
) => {
  return applyDecorators(
    ApiExtraModels(model),
    ApiOkResponse({
      description: 'Paginated response',
      schema: {
        properties: {
          items: {
            type: 'array',
            items: { $ref: getSchemaPath(model) },
          },
          meta: {
            type: 'object',
            properties: {
              total: {
                type: 'number',
                example: 100,
                description: 'Total number of items',
              },
              page: {
                type: 'number',
                example: 1,
                description: 'Current page number',
              },
              limit: {
                type: 'number',
                example: 10,
                description: 'Items per page',
              },
              totalPages: {
                type: 'number',
                example: 10,
                description: 'Total number of pages',
              },
              hasNextPage: {
                type: 'boolean',
                example: true,
                description: 'Whether there is a next page',
              },
              hasPreviousPage: {
                type: 'boolean',
                example: false,
                description: 'Whether there is a previous page',
              },
            },
          },
          links: {
            type: 'object',
            properties: {
              first: {
                type: 'string',
                example: 'http://api.example.com/products?page=1&limit=10',
                description: 'URL for the first page',
              },
              previous: {
                type: 'string',
                example: null,
                description: 'URL for the previous page',
                nullable: true,
              },
              current: {
                type: 'string',
                example: 'http://api.example.com/products?page=1&limit=10',
                description: 'URL for the current page',
              },
              next: {
                type: 'string',
                example: 'http://api.example.com/products?page=2&limit=10',
                description: 'URL for the next page',
                nullable: true,
              },
              last: {
                type: 'string',
                example: 'http://api.example.com/products?page=10&limit=10',
                description: 'URL for the last page',
                nullable: true,
              },
            },
          },
        },
      },
    }),
  );
};
