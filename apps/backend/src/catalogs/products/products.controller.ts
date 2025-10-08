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
import { Roles } from '../../identity/auth/decorators/roles.decorator';
import { ERole } from '../../identity/auth/enums/role.enum';
import { RolesGuard } from '../../identity/auth/guards/roles.guard';

/**
 * Controller responsible for handling product-related endpoints
 */
@ApiTags('Products')
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  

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
    console.log(filterDto);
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
