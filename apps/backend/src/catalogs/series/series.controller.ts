import { Body, Controller, Post } from '@nestjs/common';
import { SeriesService } from './providers/series.service';
import { CreateSeriesDto } from './dto/create-series.dto';

@Controller('series')
export class SeriesController {
  constructor(private readonly seriesService: SeriesService) {}

  @Post()
  create(@Body() createSeriesDto: CreateSeriesDto) {
    return this.seriesService.createOne(createSeriesDto);
  }
}
