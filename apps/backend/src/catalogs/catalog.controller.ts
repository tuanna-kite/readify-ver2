import { ApiBody, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { Controller, Get, Query } from '@nestjs/common';
import { EntityManager } from 'typeorm';

@ApiTags('Catalog')
@Controller('catalogs')
export class CatalogController {
  constructor(private readonly entityManager: EntityManager) {}

  @Get('search')
  @ApiQuery({
    name: 'keyword',
    required: true,
    type: String,
    description: 'Search term to filter catalogs',
  })
  @ApiResponse({
    status: 200,
    description: 'List of catalogs matching the search term',
    schema: {
      example: {
        status: 'success',
        message: 'Cart item created successfully',
        data: [
          {
            id: 1,
            name: 'Sample Bundle',
            slug: 'sample-bundle',
            type: 'bundle',
          },
          {
            id: 2,
            name: 'Sample Series',
            slug: 'sample-series',
            type: 'series',
          },
          {
            id: 3,
            name: 'Sample Product',
            slug: 'sample-product',
            type: 'product',
          },
          {
            id: 4,
            name: 'Sample Author',
            slug: 'sample-author',
            type: 'author',
          },
        ],
      }
    },
  })
  async searchCatalogs(@Query('keyword') keyword: string): Promise<
    Array<{
      id: number;
      name: string;
      slug: string;
      type: 'bundle' | 'series' | 'product';
    }>
  > {
    return this.entityManager.query(
      `
      SELECT id, name, slug, 'bundle' AS type
      FROM bundles
      WHERE name ILIKE '%${keyword}%'

      UNION ALL

      SELECT id, name, slug, 'series' AS type
      FROM series
      WHERE name ILIKE '%${keyword}%'

      UNION ALL

      SELECT id, name, slug, 'product' AS type
      FROM products
      WHERE name ILIKE '%${keyword}%'
      
      UNION ALL
      
      SELECT id, name, slug, 'author' AS type
      FROM authors
      WHERE name ILIKE '%${keyword}%'
      
      ORDER BY name ASC
      LIMIT 10;
    `,
    );
  }
}
