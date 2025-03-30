import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { SeriesService } from './providers/series.service';
import { CreateSeriesDto } from './dto/create-series.dto';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { Series } from './entities/series.entity';
import { JwtAuthGuard } from '../../identity/auth/guards/jwt-auth.guard';

@ApiTags('Series')
@Controller('series')
export class SeriesController {
  constructor(private readonly seriesService: SeriesService) {}

  /**
   * Creates a new book series with optional product associations
   * @param createSeriesDto - Series creation DTO
   * @returns The created series entity
   */
  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new book series' })
  @ApiBody({ type: CreateSeriesDto })
  @ApiResponse({
    status: 201,
    description: 'Series created successfully',
    schema: {
      example: {
        status: 'success',
        message: 'Series created successfully',
        data: {
          id: 'uuid',
          name: 'Modern JavaScript Series',
          slug: 'modern-javascript-series',
          description: 'A series of books on modern JavaScript techniques.',
          products: [
            {
              id: 'uuid',
              title: 'JavaScript Basics',
              slug: 'javascript-basics',
            },
          ],
        },
      },
    },
  })
  @ApiResponse({ status: 409, description: 'Series already exists' })
  public create(@Body() createSeriesDto: CreateSeriesDto): Promise<Series> {
    return this.seriesService.createOne(createSeriesDto);
  }
}
