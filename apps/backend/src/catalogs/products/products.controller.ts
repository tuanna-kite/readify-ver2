import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
  HttpCode,
  HttpStatus,
  BadRequestException,
  Req,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
  ApiBearerAuth,
  ApiBody,
} from '@nestjs/swagger';
import { ProductsService } from './providers/products.service';
import { JwtAuthGuard } from '../../identity/auth/guards/jwt-auth.guard';
import { CreateProductDto } from './dto/create-product.dto';
import { Product } from './entities/product.entity';
import { FilterProductDto } from './dto/filter-product.dto';
import { PaginationOptionsDto } from '../../common/dto/pagination-options.dto';
import { IPaginationResult } from '../../common/interfaces/pagination-result.interface';
import { UpdateProductDto } from './dto/update-product.dto';
import { EProductLabel } from './enums/product-label.enum';
import { ESortOrder } from '../../common/enums/sort-order.enum';
import { IRequestWithUser } from '../../identity/auth/interfaces/request-with-user.interface';

/**
 * Controller responsible for handling product-related endpoints
 */
@ApiTags('Products')
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  /**
   * Creates a new product
   *
   * @param createProductDto - DTO containing product information
   * @returns The created product
   */
  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Create a new product',
    description:
      'Creates a new product with the provided data. Requires admin role.',
  })
  @ApiBody({
    type: CreateProductDto,
    description: 'Product data to create',
    examples: {
      example1: {
        value: {
          title: 'Sample Book',
          slug: 'sample-book',
          shortDescription: 'A brief overview of the book',
          description: 'Detailed description of the book content',
          price: 150000,
          year: 2024,
          author: 'author-uuid',
          categories: ['category-uuid-1', 'category-uuid-2'],
          tags: ['tag-uuid-1', 'tag-uuid-2'],
          series: 'series-uuid',
          label: 'NEW',
        },
      },
    },
  })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'The product has been successfully created.',
    type: Product,
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Invalid input data.',
  })
  @ApiResponse({
    status: HttpStatus.CONFLICT,
    description: 'Product with this slug already exists.',
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized.',
  })
  @ApiResponse({
    status: HttpStatus.FORBIDDEN,
    description: 'Forbidden - requires admin role.',
  })
  async create(@Body() createProductDto: CreateProductDto): Promise<Product> {
    return this.productsService.createOne(createProductDto);
  }

  /**
   * Retrieves all products with optional filtering
   *
   * @param filterDto - Filter criteria for products
   * @returns Array of products matching the criteria
   */
  @Get()
  @ApiOperation({
    summary: 'Get all products',
    description:
      'Retrieves all products with optional filtering by various criteria.',
  })
  @ApiQuery({
    name: 'title',
    required: false,
    description: 'Filter by product title (partial match)',
    type: String,
  })
  @ApiQuery({
    name: 'authorId',
    required: false,
    description: 'Filter by author ID',
    type: String,
  })
  @ApiQuery({
    name: 'categoryId',
    required: false,
    description: 'Filter by category ID',
    type: String,
  })
  @ApiQuery({
    name: 'seriesId',
    required: false,
    description: 'Filter by series ID',
    type: String,
  })
  @ApiQuery({
    name: 'tagId',
    required: false,
    description: 'Filter by tag ID',
    type: String,
  })
  @ApiQuery({
    name: 'minPrice',
    required: false,
    description: 'Minimum price',
    type: Number,
  })
  @ApiQuery({
    name: 'maxPrice',
    required: false,
    description: 'Maximum price',
    type: Number,
  })
  @ApiQuery({
    name: 'year',
    required: false,
    description: 'Filter by publication year',
    type: Number,
  })
  @ApiQuery({
    name: 'label',
    required: false,
    description: 'Filter by product label (NEW, BESTSELLER, etc.)',
    type: String,
  })
  @ApiQuery({
    name: 'sortBy',
    required: false,
    description: 'Field to sort by (title, price, year, createdAt)',
    type: String,
  })
  @ApiQuery({
    name: 'sortOrder',
    required: false,
    description: 'Sort direction (ASC or DESC)',
    enum: ['ASC', 'DESC'],
    type: String,
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'List of products based on filter criteria',
    type: [Product],
  })
  async findAll(@Query() filterDto: FilterProductDto): Promise<Product[]> {
    return this.productsService.findAll(filterDto);
  }

  /**
   * Retrieves a paginated list of products
   *
   * @param paginationDto - Pagination parameters
   * @param filterDto - Filter criteria
   * @returns Paginated result containing products and metadata
   */
  @Get('paginate')
  @ApiOperation({
    summary: 'Get paginated products',
    description:
      'Retrieves a paginated list of products with filtering options.',
  })
  @ApiQuery({
    name: 'page',
    required: false,
    description: 'Page number (starts from 1)',
    type: Number,
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    description: 'Items per page',
    type: Number,
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Paginated list of products',
    schema: {
      properties: {
        items: {
          type: 'array',
          items: { $ref: '#/components/schemas/Product' },
        },
        total: { type: 'number' },
        page: { type: 'number' },
        limit: { type: 'number' },
        totalPages: { type: 'number' },
        hasNextPage: { type: 'boolean' },
        hasPreviousPage: { type: 'boolean' },
      },
    },
  })
  async paginate(
    @Query() paginationDto: PaginationOptionsDto,
    @Query() filterDto: FilterProductDto,
  ): Promise<IPaginationResult<Product>> {
    const { page = 1, limit = 10 } = paginationDto;
    return this.productsService.paginate({ page, limit }, filterDto);
  }

  /**
   * Retrieves trending products
   *
   * @returns Array of trending products
   */
  @Get('trending')
  @ApiOperation({
    summary: 'Get trending products',
    description:
      'Retrieves a list of trending products based on current popularity.',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'List of trending products',
    type: [Product],
  })
  async getTrending(
    @Query() paginationDto: PaginationOptionsDto,
    @Query() filterDto: FilterProductDto,
  ): Promise<IPaginationResult<Product>> {
    // TODO: productsService.getTrending
    filterDto.label = EProductLabel.TRENDING;
    const { page = 1, limit = 10 } = paginationDto;
    return this.productsService.paginate({ page, limit }, filterDto);
  }

  /**
   * Retrieves best-selling products
   *
   * @returns Array of best-selling products
   */
  @Get('best-sellers')
  @ApiOperation({
    summary: 'Get best-selling products',
    description:
      'Retrieves a list of best-selling products based on sales data.',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'List of best-selling products',
    type: [Product],
  })
  async getBestSellers(
    @Query() paginationDto: PaginationOptionsDto,
    @Query() filterDto: FilterProductDto,
  ): Promise<IPaginationResult<Product>> {
    // TODO: productsService.getBestSellers
    filterDto.label = EProductLabel.BEST_SELLER;
    const { page = 1, limit = 10 } = paginationDto;
    return this.productsService.paginate({ page, limit }, filterDto);
  }

  /**
   * Retrieves newly released products
   *
   * @returns Array of new release products
   */
  @Get('new-releases')
  @ApiOperation({
    summary: 'Get newly released products',
    description:
      'Retrieves a list of newly released products sorted by publication date.',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'List of new release products',
    type: [Product],
  })
  async getNewReleases(
    @Query() paginationDto: PaginationOptionsDto,
    @Query() filterDto: FilterProductDto,
  ): Promise<IPaginationResult<Product>> {
    // TODO: productsService.getNewReleases
    filterDto.sortBy = 'createdAt';
    filterDto.sortOrder = ESortOrder.DESC;
    const { page = 1, limit = 10 } = paginationDto;
    return this.productsService.paginate({ page, limit }, filterDto);
  }

  /**
   *  Retrieves popularity of products
   *
   *  @returns Array of products sorted by popularity
   */
  @Get('popular')
  @ApiOperation({
    summary: 'Get popular products',
    description:
      'Retrieves a list of popular products based on user interactions.',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'List of popular products',
    type: [Product],
  })
  async getPopular(
    @Query() paginationDto: PaginationOptionsDto,
    @Query() filterDto: FilterProductDto,
  ): Promise<IPaginationResult<Product>> {
    // TODO: productsService.getNewReleases()
    filterDto.label = EProductLabel.POPULAR;
    const { page = 1, limit = 10 } = paginationDto;
    return this.productsService.paginate({ page, limit }, filterDto);
  }

  /**
   * Retrieves recommended products for a user
   *
   * @returns Array of recommended products
   */
  @Get('recommended')
  @ApiOperation({
    summary: 'Get recommended products',
    description:
      'Retrieves a list of recommended products based on user preferences.',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'List of recommended products',
    type: [Product],
  })
  async getRecommended(
    @Query() paginationDto: PaginationOptionsDto,
    @Query() filterDto: FilterProductDto,
  ): Promise<IPaginationResult<Product>> {
    // TODO: productsService.getRecommended()
    const { page = 1, limit = 10 } = paginationDto;
    return this.productsService.paginate({ page, limit }, filterDto);
  }

  /**
   * Retrieves exclusive products
   *
   * @returns Array of exclusive products
   */
  @Get('exclusive')
  @ApiOperation({
    summary: 'Get exclusive products',
    description:
      'Retrieves a list of exclusive products available only in specific regions.',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'List of exclusive products',
    type: [Product],
  })
  async getExclusive(
    @Query() paginationDto: PaginationOptionsDto,
    @Query() filterDto: FilterProductDto,
  ): Promise<IPaginationResult<Product>> {
    // TODO: productsService.getExclusive()
    const { page = 1, limit = 10 } = paginationDto;
    filterDto.isExclusive = true;
    return this.productsService.paginate({ page, limit }, filterDto);
  }

  /**
   * Retrieves products on sale or with discounts
   *
   * @returns Array of discounted products
   */
  @Get('on-sale')
  @ApiOperation({
    summary: 'Get products on sale',
    description:
      'Retrieves all products currently on sale or with active discounts.',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'List of discounted products',
    type: [Product],
  })
  async getProductsOnSale(): Promise<Product[]> {
    // TODO: productsService.getProductsOnSale()
    return this.productsService.findAll();
  }

  /**
   * Retrieves a product by ID
   *
   * @param id - Product ID
   * @returns The requested product
   */
  @Get(':id')
  @ApiOperation({
    summary: 'Get product by ID',
    description:
      'Retrieves detailed information about a specific product by its ID.',
  })
  @ApiParam({
    name: 'id',
    description: 'Product ID (UUID)',
    type: String,
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The product details',
    type: Product,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Product not found',
  })
  async findOne(@Param('id') id: string): Promise<Product> {
    return this.productsService.findById(id);
  }

  /**
   * Retrieves a content product by ID
   *
   *  @param id - Product ID
   *  @returns The requested content product
   */
  @Get(':id/read')
  @ApiOperation({
    summary: 'Get content product by ID',
    description:
      'Retrieves detailed information about a specific content product by its ID.',
  })
  @ApiParam({
    name: 'id',
    description: 'Product ID (UUID)',
    type: String,
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The product details',
    type: Product,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Product not found',
  })
  async findContentProduct(@Param('id') id: string): Promise<Product | null> {
    return this.productsService.readContentEbook(id);
  }

  /**
   * Retrieves a product by its slug
   *
   * @param slug - Product slug
   * @returns The requested product
   */
  @Get(':id/check-buyer')
  @ApiOperation({
    summary: 'Check if user is a buyer of the product',
    description: 'Checks if the user is a buyer of the product by its ID.',
  })
  @ApiParam({
    name: 'id',
    description: 'Product ID (UUID)',
    type: String,
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The product details',
    type: Product,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Product not found',
  })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  checkBuyer(
    @Param('id') id: string,
    @Req() req: IRequestWithUser,
  ): Promise<boolean | null> {
    return this.productsService.checkBuyer(id, req.user.id);
  }

  /**
   * Retrieves a product by slug
   *
   * @param slug - Product slug
   * @returns The requested product
   */
  @Get('slug/:slug')
  @ApiOperation({
    summary: 'Get product by slug',
    description:
      'Retrieves detailed information about a specific product by its slug.',
  })
  @ApiParam({
    name: 'slug',
    description: 'Product slug (URL-friendly identifier)',
    type: String,
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The product details',
    type: Product,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Product not found',
  })
  async findBySlug(@Param('slug') slug: string): Promise<Product> {
    return this.productsService.findBySlug(slug);
  }

  /**
   * Updates a product
   *
   * @param id - Product ID
   * @param updateProductDto - Updated product data
   * @returns The updated product
   */
  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Update a product',
    description:
      'Updates an existing product with the provided data. Requires admin role.',
  })
  @ApiParam({
    name: 'id',
    description: 'Product ID to update',
    type: String,
  })
  @ApiBody({
    type: UpdateProductDto,
    description: 'Product data to update (partial)',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The product has been successfully updated.',
    type: Product,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Product not found',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Invalid input data',
  })
  @ApiResponse({
    status: HttpStatus.CONFLICT,
    description: 'Product with this slug already exists',
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: HttpStatus.FORBIDDEN,
    description: 'Forbidden - requires admin role',
  })
  async update(
    @Param('id') id: string,
    @Body() updateProductDto: UpdateProductDto,
  ): Promise<Product> {
    return this.productsService.updateOne(id, updateProductDto);
  }

  /**
   * Deletes a product
   *
   * @param id - Product ID
   * @returns Success message
   */
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Delete a product',
    description: 'Permanently deletes a product. Requires admin role.',
  })
  @ApiParam({
    name: 'id',
    description: 'Product ID to delete',
    type: String,
  })
  @ApiResponse({
    status: HttpStatus.NO_CONTENT,
    description: 'The product has been successfully deleted.',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Product not found',
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: HttpStatus.FORBIDDEN,
    description: 'Forbidden - requires admin role',
  })
  async remove(@Param('id') id: string): Promise<boolean> {
    return this.productsService.remove(id);
  }

  /**
   * Soft deletes a product (marks as deleted without removing from database)
   *
   * @param id - Product ID
   * @returns The soft-deleted product
   */
  @Delete(':id/soft')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Soft delete a product',
    description:
      'Marks a product as deleted without removing it from the database. Requires admin role.',
  })
  @ApiParam({
    name: 'id',
    description: 'Product ID to soft delete',
    type: String,
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The product has been successfully marked as deleted.',
    type: Product,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Product not found',
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: HttpStatus.FORBIDDEN,
    description: 'Forbidden - requires admin role',
  })
  async softDelete(@Param('id') id: string): Promise<Product> {
    return this.productsService.softDelete(id);
  }

  /**
   * Restores a soft-deleted product
   *
   * @param id - Product ID
   * @returns The restored product
   */
  @Patch(':id/restore')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Restore a soft-deleted product',
    description:
      'Restores a previously soft-deleted product. Requires admin role.',
  })
  @ApiParam({
    name: 'id',
    description: 'Product ID to restore',
    type: String,
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The product has been successfully restored.',
    type: Product,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Product not found',
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: HttpStatus.FORBIDDEN,
    description: 'Forbidden - requires admin role',
  })
  async restore(@Param('id') id: string): Promise<Product> {
    return this.productsService.restore(id);
  }

  /**
   * Retrieves products by author
   *
   * @param authorId - Author ID
   * @returns Array of products by the specified author
   */
  @Get('by-author/:authorId')
  @ApiOperation({
    summary: 'Get products by author',
    description: 'Retrieves all products created by a specific author.',
  })
  @ApiParam({
    name: 'authorId',
    description: 'Author ID',
    type: String,
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'List of products by the specified author',
    type: [Product],
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Author not found',
  })
  async findByAuthor(@Param('authorId') authorId: string): Promise<Product[]> {
    return this.productsService.findByAuthor(authorId);
  }

  /**
   * Retrieves products by category
   *
   * @param categoryId - Category ID
   * @returns Array of products in the specified category
   */
  @Get('by-category/:categoryId')
  @ApiOperation({
    summary: 'Get products by category',
    description: 'Retrieves all products belonging to a specific category.',
  })
  @ApiParam({
    name: 'categoryId',
    description: 'Category ID',
    type: String,
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'List of products in the specified category',
    type: [Product],
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Category not found',
  })
  async findByCategory(
    @Param('categoryId') categoryId: string,
  ): Promise<Product[]> {
    return this.productsService.findByCategory(categoryId);
  }

  /**
   * Retrieves products by tag
   *
   * @param tagId - Tag ID
   * @returns Array of products with the specified tag
   */
  @Get('by-tag/:tagId')
  @ApiOperation({
    summary: 'Get products by tag',
    description: 'Retrieves all products associated with a specific tag.',
  })
  @ApiParam({
    name: 'tagId',
    description: 'Tag ID',
    type: String,
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'List of products with the specified tag',
    type: [Product],
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Tag not found',
  })
  async findByTag(@Param('tagId') tagId: string): Promise<Product[]> {
    return this.productsService.findByTag(tagId);
  }

  /**
   * Retrieves related products for a specific product
   *
   * @param id - Product ID
   * @returns Array of related products
   */
  @Get(':id/related')
  @ApiOperation({
    summary: 'Get related products',
    description:
      'Retrieves products related to a specific product based on categories, author, or tags.',
  })
  @ApiParam({
    name: 'id',
    description: 'Product ID',
    type: String,
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'List of related products',
    type: [Product],
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Product not found',
  })
  async getRelatedProducts(@Param('id') id: string): Promise<Product[]> {
    // TODO: productsService.getRelatedProducts()
    return this.productsService.findByIds([id]);
  }

  /**
   * Retrieves products in the same series
   *
   * @param seriesId - Series ID
   * @returns Array of products in the series
   */
  @Get('by-series/:seriesId')
  @ApiOperation({
    summary: 'Get products by series',
    description: 'Retrieves all products belonging to a specific series.',
  })
  @ApiParam({
    name: 'seriesId',
    description: 'Series ID',
    type: String,
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'List of products in the specified series',
    type: [Product],
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Series not found',
  })
  async findBySeries(@Param('seriesId') seriesId: string): Promise<Product[]> {
    return this.productsService.findBySeries(seriesId);
  }

  /**
   * Searches for products based on a search term
   *
   * @param searchTerm - Term to search for
   * @returns Array of matching products
   */
  @Get('search/:searchTerm')
  @ApiOperation({
    summary: 'Search products',
    description:
      'Searches for products by title, description, author name, or category name.',
  })
  @ApiParam({
    name: 'searchTerm',
    description: 'Search term',
    type: String,
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'List of products matching the search term',
    type: [Product],
  })
  async search(@Param('searchTerm') searchTerm: string): Promise<Product[]> {
    if (!searchTerm || searchTerm.trim().length < 2) {
      throw new BadRequestException(
        'Search term must be at least 2 characters',
      );
    }
    return this.productsService.search(searchTerm);
  }
}
