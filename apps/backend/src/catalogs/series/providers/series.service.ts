import {
  ConflictException,
  forwardRef,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Series } from '../series.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateSeriesDto } from '../dto/create-series.dto';
import { ProductsService } from '../../products/providers/products.service';

@Injectable()
export class SeriesService {
  constructor(
    @InjectRepository(Series)
    private readonly seriesRepository: Repository<Series>,
    @Inject(forwardRef(() => ProductsService))
    private readonly productsService: ProductsService,
  ) {}

  async findOneBySlug(slug: string): Promise<Series> {
    const series = await this.seriesRepository.findOneBy({
      slug,
    });

    if (!series) {
      throw new NotFoundException('No such series');
    }

    return series;
  }

  // Handle create Series
  async createOne(createSeriesDto: CreateSeriesDto): Promise<Series> {
    // Check existing
    const existing = await this.seriesRepository.findOneBy({
      slug: createSeriesDto.slug,
    });

    if (existing) {
      throw new ConflictException('This series already exists');
    }

    // Handle if this series has products
    const products = createSeriesDto.products
      ? await this.productsService.findManyBySlugs(createSeriesDto.products)
      : undefined;

    const newSeries = this.seriesRepository.create({
      ...createSeriesDto,
      products,
    });

    return await this.seriesRepository.save(newSeries);
  }
}
