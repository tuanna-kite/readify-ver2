import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiParam, ApiQuery, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../../identity/auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../../identity/auth/guards/roles.guard';
import { Roles } from '../../../identity/auth/decorators/roles.decorator';
import { ERole } from '../../../identity/auth/enums/role.enum';
import { CategoriesService } from '../providers/categories.service';
import { CreateCategoryDto } from '../dto/create-category.dto';
import { UpdateCategoryDto } from '../dto/update-category.dto';
import { PaginationOptionsDto } from '../../../common/dto/pagination-options.dto';
import { IPaginationResult } from '../../../common/interfaces/pagination-result.interface';
import { FilterCategoryDto } from '../dto/filter-category.dto';
import { Category } from '../entities/category.entity';

@ApiTags('Admin Categories')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(ERole.ADMIN)
@Controller('admin/categories')
export class AdminCategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @Post()
  @ApiOperation({ summary: 'Admin - Create category' })
  @ApiBody({ type: CreateCategoryDto })
  async create(@Body() createDto: CreateCategoryDto): Promise<Category> {
    return this.categoriesService.createOne(createDto);
  }

  @Get('paginate')
  @ApiOperation({ summary: 'Admin - Paginate categories' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  async paginate(
    @Query() paginationDto: PaginationOptionsDto,
    @Query() filterDto: FilterCategoryDto,
  ): Promise<IPaginationResult<Category>> {
    const { page = 1, limit = 10 } = paginationDto;
    return this.categoriesService.paginate({ page, limit }, filterDto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Admin - Get category by ID' })
  @ApiParam({ name: 'id', description: 'Category ID' })
  async findOne(@Param('id') id: string): Promise<Category> {
    return this.categoriesService.findById(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Admin - Update category' })
  @ApiParam({ name: 'id', description: 'Category ID' })
  @ApiBody({ type: UpdateCategoryDto })
  async update(
    @Param('id') id: string,
    @Body() updateDto: UpdateCategoryDto,
  ): Promise<Category> {
    return this.categoriesService.updateOne(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Admin - Delete category' })
  @ApiParam({ name: 'id', description: 'Category ID' })
  async remove(@Param('id') id: string) {
    return this.categoriesService.deleteOne(id);
  }
}


