import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiParam, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../../identity/auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../../identity/auth/guards/roles.guard';
import { Roles } from '../../../identity/auth/decorators/roles.decorator';
import { ERole } from '../../../identity/auth/enums/role.enum';
import { SeriesService } from '../providers/series.service';
import { CreateSeriesDto } from '../dto/create-series.dto';
import { UpdateSeriesDto } from '../dto/update-series.dto';
import { FilterSeriesDto } from '../dto/filter-series.dto';
import { PaginationOptionsDto } from '../../../common/dto/pagination-options.dto';
import { IPaginationResult } from '../../../common/interfaces/pagination-result.interface';
import { Series } from '../entities/series.entity';

@ApiTags('Admin Series')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(ERole.ADMIN)
@Controller('admin/series')
export class AdminSeriesController {
  constructor(private readonly seriesService: SeriesService) {}

  @Post()
  @ApiOperation({ summary: 'Admin - Create series' })
  @ApiBody({ type: CreateSeriesDto })
  @ApiResponse({ 
    status: 201, 
    description: 'Series created successfully',
    type: Series 
  })
  @ApiResponse({ status: 409, description: 'Series already exists' })
  async create(@Body() createDto: CreateSeriesDto): Promise<Series> {
    return this.seriesService.createOne(createDto);
  }

  @Get('paginate')
  @ApiOperation({ summary: 'Admin - Paginate series' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number (starts from 1)' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Items per page' })
  @ApiResponse({ 
    status: 200, 
    description: 'Paginated list of series',
    schema: {
      properties: {
        items: {
          type: 'array',
          items: { $ref: '#/components/schemas/Series' },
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
    @Query() filterDto: FilterSeriesDto,
  ): Promise<IPaginationResult<Series>> {
    const { page = 1, limit = 10 } = paginationDto;
    return this.seriesService.paginate({ page, limit }, filterDto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Admin - Get series by ID' })
  @ApiParam({ name: 'id', description: 'Series ID' })
  @ApiResponse({ 
    status: 200, 
    description: 'Series found',
    type: Series 
  })
  @ApiResponse({ status: 404, description: 'Series not found' })
  async findOne(@Param('id') id: string): Promise<Series> {
    return this.seriesService.findById(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Admin - Update series' })
  @ApiParam({ name: 'id', description: 'Series ID' })
  @ApiBody({ type: UpdateSeriesDto })
  @ApiResponse({ 
    status: 200, 
    description: 'Series updated successfully',
    type: Series 
  })
  @ApiResponse({ status: 404, description: 'Series not found' })
  @ApiResponse({ status: 409, description: 'Series slug already exists' })
  async update(
    @Param('id') id: string,
    @Body() updateDto: UpdateSeriesDto,
  ): Promise<Series> {
    return this.seriesService.updateOne(id, updateDto);
  }

  // @Delete(':id')
  // @ApiOperation({ summary: 'Admin - Delete series' })
  // @ApiParam({ name: 'id', description: 'Series ID' })
  // @ApiResponse({
  //   status: 200,
  //   description: 'Series deleted successfully'
  // })
  // @ApiResponse({ status: 404, description: 'Series not found' })
  // async remove(@Param('id') id: string): Promise<boolean> {
  //   return this.seriesService.deleteOne(id);
  // }
}

