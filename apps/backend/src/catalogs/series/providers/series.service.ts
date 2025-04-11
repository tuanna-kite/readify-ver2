import {
  ConflictException,
  forwardRef,
  Inject,
  Injectable,
} from '@nestjs/common';
import { Series } from '../entities/series.entity';
import { CreateSeriesDto } from '../dto/create-series.dto';
import { ProductsService } from '../../products/providers/products.service';
import { BaseCatalogService } from '../../core/services/base-catalog.service';
import { UpdateSeriesDto } from '../dto/update-series.dto';
import { SeriesRepository } from '../repositories/series.repostory';
import { FilterSeriesDto } from '../dto/filter-series.dto';
import { CatalogHelperService } from '../../core/services/catalog-helper.service';

@Injectable()
export class SeriesService extends BaseCatalogService<
  Series,
  CreateSeriesDto,
  UpdateSeriesDto,
  FilterSeriesDto,
  SeriesRepository
> {
  constructor(
    seriesRepository: SeriesRepository,
    catalogHelper: CatalogHelperService,
    @Inject(forwardRef(() => ProductsService))
    private readonly productsService: ProductsService,
  ) {
    super(seriesRepository, catalogHelper, 'Series');
  }

  /**
   * Creates a new series and optionally associates products by slug.
   *
   * @param {CreateSeriesDto} createDto - DTO containing series data and product slugs.
   * @returns {Promise<Series>} - The created series entity.
   * @throws {ConflictException} - If the series with the given slug already exists.
   */
  override async createOne(createDto: CreateSeriesDto): Promise<Series> {
    const { name, description, products: productIds } = createDto;

    // Check if series already exists
    if (createDto.slug) {
      const existing = await this.findBySlug(createDto.slug);
      if (existing) {
        throw new ConflictException('This series already exists');
      }
    }

    let slug = createDto.slug;
    if (!createDto.slug) {
      slug = await this.createSlug(name);
    }

    // Fetch and validate associated products if provided
    const products = productIds?.length
      ? await this.productsService.findByIds(productIds)
      : [];

    return await this.repository.createOne({
      name,
      slug,
      products,
      description,
    });
  }

  override async updateOne(
    id: string,
    updateDto: UpdateSeriesDto,
  ): Promise<Series> {
    const series = await this.findById(id);

    const name = updateDto.name ?? series.name;

    if (updateDto.slug) {
      const existing = await this.repository.findBySlug(updateDto.slug);
      if (existing) {
        throw new ConflictException('Category already exists');
      }
    }

    let slug = updateDto.slug ?? series.slug;
    if (updateDto.name && !updateDto.slug) {
      slug = await this.createSlug(updateDto.name);
    }

    const products = updateDto.products
      ? await this.productsService.findByIds(updateDto.products)
      : series.products;

    return this.repository.update(id, {
      description: updateDto.description ?? series.description,
      products,
      slug,
      name,
    });
  }

  protected getRelations(): string[] {
    return ['products'];
  }
}
