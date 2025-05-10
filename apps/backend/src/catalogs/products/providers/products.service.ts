import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { Product } from '../entities/product.entity';
import { FindManyOptions, FindOptionsWhere, In, Like } from 'typeorm';
import { CategoriesService } from '../../categories/providers/categories.service';
import { AuthorsService } from '../../authors/providers/authors.service';
import { SeriesService } from '../../series/providers/series.service';
import { BundlesService } from '../../bundles/providers/bundles.service';
import { TagsService } from '../../tags/providers/tags.service';
import { ProductRepository } from '../repositories/product.repository';
import { FilterProductDto } from '../dto/filter-product.dto';
import { CreateProductDto } from '../dto/create-product.dto';
import { Tag } from '../../tags/tag.entity';
import { Series } from '../../series/entities/series.entity';
import { UpdateProductDto } from '../dto/update-product.dto';
import { Author } from '../../authors/entities/author.entity';
import { Category } from '../../categories/entities/category.entity';
import { Bundle } from '../../bundles/entities/bundle.entity';
import { CatalogHelperService } from '../../core/services/catalog-helper.service';
import { BaseCatalogService } from '../../core/services/base-catalog.service';
import { isNil } from '@nestjs/common/utils/shared.utils';

@Injectable()
export class ProductsService extends BaseCatalogService<
  Product,
  CreateProductDto,
  UpdateProductDto,
  FilterProductDto,
  ProductRepository
> {
  constructor(
    repository: ProductRepository,
    catalogHelper: CatalogHelperService,
    private readonly categoriesService: CategoriesService,
    private readonly authorsService: AuthorsService,
    @Inject(forwardRef(() => SeriesService))
    private readonly seriesService: SeriesService,
    @Inject(forwardRef(() => BundlesService))
    private readonly bundlesService: BundlesService,
    private readonly tagsService: TagsService,
  ) {
    super(repository, catalogHelper, 'Product');
  }

  /**
   * Find products by author
   */
  async findByAuthor(authorId: string): Promise<Product[]> {
    return this.repository.findByAuthor(authorId);
  }

  /**
   * Find products by category
   */
  async findByCategory(categoryId: string): Promise<Product[]> {
    return this.repository.findByCategory(
      categoryId,
      this.getDefaultFindOptions(),
    );
  }
  /**
   * Find products by category
   */
  async findBySeries(seriesId: string): Promise<Product[]> {
    return this.repository.findBySeries(seriesId, this.getDefaultFindOptions());
  }

  /**
   * Find products by tag
   */
  async findByTag(tagId: string): Promise<Product[]> {
    return this.repository.findByTag(tagId);
  }

  /**
   * Create a new product
   */
  override async createOne(createDto: CreateProductDto): Promise<Product> {
    // Fetch related entities
    const author = await this.authorsService.findById(createDto.author);
    const categories = await this.categoriesService.findByIds(
      createDto.categories,
    );

    let series: Series | undefined = undefined;
    if (createDto.series) {
      series = await this.seriesService.findById(createDto.series);
    }

    let tags: Tag[] = [];
    if (createDto.tags && createDto.tags.length > 0) {
      tags = await this.tagsService.findByIds(createDto.tags);
    }

    let bundles: Bundle[] = [];
    if (createDto.bundles && createDto.bundles.length > 0) {
      bundles = await this.bundlesService.findByIds(createDto.bundles);
    }

    const slug =
      createDto.slug ||
      (await this.catalogHelper.generateSlug(createDto.name, async (slug) => {
        // Check if a product with this slug already exists
        const existing = await this.repository.findBySlug(slug);
        return !!existing; // Return true if found (exists), false if not
      }));

    return this.repository.createOne({
      name: createDto.name,
      slug,
      summary: createDto.summary,
      description: createDto.description,
      price: createDto.price,
      year: createDto.year,
      label: createDto.label,
      author,
      categories,
      series,
      tags,
      bundles,
    });
  }

  /**
   * Update a product
   */
  override async updateOne(
    id: string,
    updateDto: UpdateProductDto,
  ): Promise<Product> {
    const product = await this.findById(id);

    const author: Author = updateDto.author
      ? await this.authorsService.findById(updateDto.author)
      : product.author;

    const categories: Category[] = updateDto.categories
      ? await this.categoriesService.findByIds(updateDto.categories)
      : product.categories;

    const series = updateDto.series
      ? await this.seriesService.findById(updateDto.series)
      : product.series;

    const tags = updateDto.tags
      ? await this.tagsService.findByIds(updateDto.tags)
      : product.tags;

    const name = updateDto.name ?? product.name;
    const description = updateDto.description ?? product.description;
    const summary = updateDto.summary ?? product.summary;
    const price = updateDto.price ?? product.price;
    const year = updateDto.year ?? product.year;
    const label = updateDto.label ?? product.label;

    const slug =
      updateDto.name || updateDto.slug
        ? await this.createSlug(name, updateDto.slug)
        : product.slug;

    return this.repository.update(id, {
      name,
      slug,
      description,
      summary,
      price,
      year,
      label,
      // Relations
      author,
      categories,
      series,
      tags,
    });
  }

  /**
   * Get entity relations to include in queries
   */
  protected override getRelations(): string[] {
    return ['categories', 'author', 'tags', 'series'];
  }

  /**
   * Helper function to create find options from filter DTO
   */
  protected override customizeFilterOptions(
    options: FindManyOptions<Product>,
    filterDto: FilterProductDto,
  ): FindManyOptions<Product> {
    const where = options.where as FindOptionsWhere<Product>;

    if (filterDto.search) {
      where.name = Like(`%${filterDto.search}%`);
    }

    if (filterDto.name) {
      where.name = Like(`%${filterDto.name}%`);
    }

    if (filterDto.authorId) {
      where.author = { id: filterDto.authorId };
    }

    if (filterDto.categoryId) {
      where.categories = { id: filterDto.categoryId };
    }

    if (filterDto.seriesId) {
      where.series = { id: filterDto.seriesId };
    }

    if (filterDto.tagId) {
      where.tags = { id: filterDto.tagId };
    }

    if (filterDto.year) {
      where.year = filterDto.year;
    }

    if (filterDto.label) {
      where.label = filterDto.label;
    }

    if (!isNil(filterDto.isExclusive)) {
      where.isExclusive = filterDto.isExclusive;
    }

    if (filterDto.ids && filterDto.ids.length > 0) {
      where.id = In(filterDto.ids);
    }

    // Handle price filtering
    this.applyRangeFilter(
      where,
      'price',
      filterDto.minPrice,
      filterDto.maxPrice,
    );

    return options;
  }

  async readContentEbook(id: string): Promise<Product | null> {
    const product = await this.findById(id);
    return this.repository.readContentEbook(product.id);
  }

  async checkBuyer(id: string, userId: string): Promise<boolean | null> {
    const product = await this.findById(id);
    return this.repository.checkBuyer(product.id, userId);
  }
}
