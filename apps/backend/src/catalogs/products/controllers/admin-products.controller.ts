import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiParam, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../../identity/auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../../identity/auth/guards/roles.guard';
import { Roles } from '../../../identity/auth/decorators/roles.decorator';
import { ERole } from '../../../identity/auth/enums/role.enum';
import { ProductsService } from '../providers/products.service';
import { PaginationOptionsDto } from '../../../common/dto/pagination-options.dto';
import { FilterProductDto } from '../dto/filter-product.dto';
import { IPaginationResult } from '../../../common/interfaces/pagination-result.interface';
import { Product } from '../entities/product.entity';
import { CreateProductDto } from '../dto/create-product.dto';
import { UpdateProductDto } from '../dto/update-product.dto';

@ApiTags('Admin Products')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(ERole.ADMIN)
@Controller('admin/products')
export class AdminProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  @ApiOperation({ summary: 'Admin - Create a new product' })
  @ApiBody({ type: CreateProductDto, description: 'Product data to create' })
  @ApiResponse({ status: 201, description: 'Product created', type: Product })
  async create(@Body() createProductDto: CreateProductDto): Promise<Product> {
    return this.productsService.createOne(createProductDto);
  }

  @Get('paginate')
  @ApiOperation({ summary: 'Admin - Get paginated products' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  async paginate(
    @Query() paginationDto: PaginationOptionsDto,
    @Query() filterDto: FilterProductDto,
  ): Promise<IPaginationResult<Product>> {
    const { page = 1, limit = 10 } = paginationDto;
    return this.productsService.paginate({ page, limit }, filterDto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Admin - Get product by ID' })
  @ApiParam({ name: 'id', description: 'Product ID' })
  async findOne(@Param('id') id: string): Promise<Product> {
    return this.productsService.findById(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Admin - Update a product' })
  @ApiParam({ name: 'id', description: 'Product ID to update' })
  @ApiBody({ type: UpdateProductDto })
  @ApiResponse({ status: HttpStatus.OK, description: 'Product updated', type: Product })
  async update(
    @Param('id') id: string,
    @Body() updateProductDto: UpdateProductDto,
  ): Promise<Product> {
    return this.productsService.updateOne(id, updateProductDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Admin - Hard delete a product' })
  @ApiParam({ name: 'id', description: 'Product ID to delete' })
  async remove(@Param('id') id: string): Promise<boolean> {
    return this.productsService.remove(id);
  }

  @Delete(':id/soft')
  @ApiOperation({ summary: 'Admin - Soft delete a product' })
  @ApiParam({ name: 'id', description: 'Product ID to soft delete' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Product soft-deleted', type: Product })
  async softDelete(@Param('id') id: string): Promise<Product> {
    return this.productsService.softDelete(id);
  }

  @Patch(':id/restore')
  @ApiOperation({ summary: 'Admin - Restore a soft-deleted product' })
  @ApiParam({ name: 'id', description: 'Product ID to restore' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Product restored', type: Product })
  async restore(@Param('id') id: string): Promise<Product> {
    return this.productsService.restore(id);
  }
}


