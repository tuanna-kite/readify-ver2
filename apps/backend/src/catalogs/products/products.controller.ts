import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CreateProductDto } from './dto/create-product.dto';
import { ProductsService } from './providers/products.service';
import { Product } from './product.entity';
import { JwtAuthGuard } from '../../identity/auth/guards/jwt-auth.guard';

@ApiTags('Products')
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  /**
   * Creates a new product
   * @param createProductDto - DTO containing product information
   * @returns The created product
   */
  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new product' })
  @ApiBody({ type: CreateProductDto })
  @ApiResponse({
    status: 201,
    description: 'The product has been successfully created.',
    schema: {
      example: {
        status: 'success',
        message: 'Product created successfully',
        data: {
          id: 'uuid',
          title: 'Book Title',
          slug: 'book-title',
          shortDescription: 'Short summary...',
          description: 'Detailed description...',
          price: 120000,
          year: 2024,
          author: { id: 'uuid', name: 'Author Name' },
          categories: [{ id: 'uuid', name: 'Category 1' }],
          series: { id: 'uuid', title: 'Series Title' },
          bundles: [{ id: 'uuid', title: 'Bundle Title' }],
          tags: [{ id: 'uuid', name: 'Tag 1' }],
        },
      },
    },
  })
  @ApiResponse({ status: 409, description: 'Product already exists.' })
  createProduct(@Body() createProductDto: CreateProductDto): Promise<Product> {
    return this.productsService.create(createProductDto);
  }

  /**
   * Retrieves all products
   * @returns Array of products
   */
  @Get()
  @ApiOperation({ summary: 'Get all products' })
  @ApiResponse({
    status: 200,
    description: 'List of all products',
    schema: {
      example: {
        status: 'success',
        message: 'Request successful',
        data: [
          {
            id: 'uuid',
            title: 'Product 1',
            slug: 'product-1',
            price: 200000,
            year: 2024,
          },
        ],
      },
    },
  })
  findAll(): Promise<Product[]> {
    return this.productsService.findAll();
  }

  /**
   * Retrieves trending products
   * @returns Array of trending products
   */
  @Get('trending')
  @ApiOperation({ summary: 'Get trending products' })
  @ApiResponse({
    status: 200,
    description: 'List of trending products',
    schema: {
      example: {
        status: 'success',
        message: 'Request successful',
        data: [
          {
            id: 'uuid',
            title: 'Trending Book',
            slug: 'trending-book',
            price: 180000,
            year: 2023,
          },
        ],
      },
    },
  })
  getTrending(): Promise<Product[]> {
    return this.productsService.getTrendings();
  }

  /**
   * Retrieves best-selling products
   * @returns Array of best-sellers
   */
  @Get('best-sellers')
  @ApiOperation({ summary: 'Get best-selling products' })
  @ApiResponse({
    status: 200,
    description: 'List of best-selling products',
    schema: {
      example: {
        status: 'success',
        message: 'Request successful',
        data: [
          {
            id: 'uuid',
            title: 'Bestseller Book',
            slug: 'bestseller-book',
            price: 150000,
            year: 2022,
          },
        ],
      },
    },
  })
  getBestSellers(): Promise<Product[]> {
    return this.productsService.getBestSellers();
  }

  /**
   * Retrieves newly released products
   * @returns Array of new releases
   */
  @Get('new-releases')
  @ApiOperation({ summary: 'Get newly released products' })
  @ApiResponse({
    status: 200,
    description: 'List of new release products',
    schema: {
      example: {
        status: 'success',
        message: 'Request successful',
        data: [
          {
            id: 'uuid',
            title: 'New Release Book',
            slug: 'new-release-book',
            price: 210000,
            year: 2024,
          },
        ],
      },
    },
  })
  getNewReleases(): Promise<Product[]> {
    return this.productsService.getNewReleases();
  }
}
