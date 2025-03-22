import {
  ConflictException,
  forwardRef,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Series } from '../series.entity';
import { CreateSeriesDto } from '../dto/create-series.dto';
import { ProductsService } from '../../products/providers/products.service';
import { Product } from '../../products/product.entity';

@Injectable()
export class SeriesService {
  constructor(
    @InjectRepository(Series)
    private readonly seriesRepository: Repository<Series>,

    @Inject(forwardRef(() => ProductsService))
    private readonly productsService: ProductsService,
  ) {}

  /**
   * Retrieves a series by its slug.
   *
   * @param {string} slug - The unique slug identifier of the series.
   * @returns {Promise<Series>} - The found series entity.
   * @throws {NotFoundException} - If no series is found with the given slug.
   */
  async findOneBySlug(slug: string): Promise<Series> {
    const series = await this.seriesRepository.findOne({
      where: { slug },
      relations: ['products'], // ✅ include products if needed
    });

    if (!series) {
      throw new NotFoundException('No such series');
    }

    return series;
  }

  /**
   * Creates a new series and optionally associates products by slug.
   *
   * @param {CreateSeriesDto} createSeriesDto - DTO containing series data and product slugs.
   * @returns {Promise<Series>} - The created series entity.
   * @throws {ConflictException} - If the series with the given slug already exists.
   */
  async createOne(createSeriesDto: CreateSeriesDto): Promise<Series> {
    const { slug, products: productSlugs } = createSeriesDto;

    // Check if series already exists
    const existing = await this.seriesRepository.findOneBy({ slug });
    if (existing) {
      throw new ConflictException('This series already exists');
    }

    // Fetch and validate associated products if provided
    const products = productSlugs?.length
      ? await this.productsService.findManyBySlugs(productSlugs)
      : [];

    // Create and save new series
    const newSeries = this.seriesRepository.create({
      ...createSeriesDto,
      products,
    });

    return this.seriesRepository.save(newSeries);
  }

  async findOneById(id: string): Promise<Series> {
    const series = await this.seriesRepository.findOne({
      where: { id },
      select: {
        id: true,
        slug: true,
        products: {
          id: true,
          title: true,
          author: { id: true, name: true, slug: true },
          year: true,
          price: true,
          slug: true,
          categories: { name: true, slug: true, id: true },
        },
        name: true,
      },
      relations: ['products'],
    });

    if (!series) throw new NotFoundException('Product not found');

    return series;
  }
}
