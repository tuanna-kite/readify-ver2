import {
  ConflictException,
  forwardRef,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateProductDto } from '../dto/create-product.dto';
import { Product } from '../product.entity';
import { In, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CategoriesService } from '../../categories/providers/categories.service';
import { AuthorsService } from '../../authors/providers/authors.service';
import { SeriesService } from '../../series/providers/series.service';
import { BundlesService } from '../../bundles/providers/bundles.service';
import { TagsService } from '../../tags/providers/tags.service';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly productsRepository: Repository<Product>,
    private readonly categoriesService: CategoriesService,
    private readonly authorsService: AuthorsService,
    @Inject(forwardRef(() => SeriesService))
    private readonly seriesService: SeriesService,
    @Inject(forwardRef(() => BundlesService))
    private readonly bundlesService: BundlesService,
    private readonly tagsService: TagsService,
  ) {}

  /**
   * Creates a new product after validating categories, author, series, bundles, and tags.
   * @param createProductDto - DTO containing product creation data
   * @returns Newly created Product entity
   */
  async create(createProductDto: CreateProductDto): Promise<Product> {
    const product = await this.productsRepository.findOne({
      where: { slug: createProductDto.slug },
    });
    if (product) throw new ConflictException('Product already exists');

    const categories = await this.categoriesService.findManyBySlugs(
      createProductDto.categories,
    );
    const author = await this.authorsService.findOneBySlug(
      createProductDto.author,
    );
    const series = createProductDto.series
      ? await this.seriesService.findOneBySlug(createProductDto.series)
      : undefined;
    const bundles = createProductDto.bundles
      ? await this.bundlesService.findManyBySlugs(createProductDto.bundles)
      : undefined;
    const tags = createProductDto.tags
      ? await this.tagsService.findManyBySlugs(createProductDto.tags)
      : undefined;

    const newProduct = this.productsRepository.create({
      ...createProductDto,
      categories,
      author,
      series,
      bundles,
      tags,
    });
    return this.productsRepository.save(newProduct);
  }

  /**
   * Retrieves all products from the database.
   * @returns Array of Product entities
   */
  async findAll(): Promise<Product[]> {
    return this.productsRepository.find({
      relations: ['author', 'categories', 'series', 'bundles', 'tags'],
    });
  }

  /**
   * Finds multiple products by their slugs.
   * @param slugs - Array of product slugs
   * @returns Array of matching Product entities
   */
  async findManyBySlugs(slugs: string[]): Promise<Product[]> {
    const products = await this.productsRepository.find({
      where: { slug: In(slugs) },
      relations: ['author', 'categories', 'series', 'bundles', 'tags'],
    });
    if (products.length !== slugs.length) {
      throw new NotFoundException('Some products not found');
    }
    return products;
  }

  /**
   * Finds multiple products by their IDs.
   * @param ids - Array of product IDs
   * @returns Array of matching Product entities
   */
  async findManyByIds(ids: string[]): Promise<Product[]> {
    const products = await this.productsRepository.find({
      where: { id: In(ids) },
      relations: ['author', 'categories', 'series', 'bundles', 'tags'],
    });
    if (products.length !== ids.length) {
      throw new NotFoundException('Some products not found');
    }
    return products;
  }

  /**
   * Retrieves trending products based on a custom rule (e.g., view count).
   * @returns Array of trending Product entities
   */
  async getTrendings(): Promise<Product[]> {
    // Example: Return most recently created products as trending
    return this.productsRepository.find({
      order: { createdAt: 'DESC' },
      take: 10,
      relations: ['author', 'categories', 'series', 'bundles', 'tags'],
    });
  }

  /**
   * Retrieves best-selling products based on order history.
   * @returns Array of best-selling Product entities
   */
  async getBestSellers(): Promise<Product[]> {
    // TODO: Replace with actual sales aggregation once available
    return this.productsRepository.find({
      order: { createdAt: 'DESC' },
      take: 10,
      relations: ['author', 'categories', 'series', 'bundles', 'tags'],
    });
  }

  /**
   * Retrieves newly released products based on publish year or added date.
   * @returns Array of new release Product entities
   */
  async getNewReleases(): Promise<Product[]> {
    return this.productsRepository.find({
      order: { year: 'DESC' },
      take: 10,
      relations: ['author', 'categories', 'series', 'bundles', 'tags'],
    });
  }

  async findOneById(id: string, verbose: boolean = false): Promise<Product> {
    const product = await this.productsRepository.findOne({
      where: { id: id },
      select: verbose
        ? undefined
        : {
            id: true,
            title: true,
            author: { id: true, name: true, slug: true },
            year: true,
            price: true,
            slug: true,
            categories: { name: true, slug: true, id: true },
            series: { name: true, slug: true, id: true },
          },
      relations: ['author', 'categories', 'series'],
    });

    if (!product) throw new NotFoundException('Product not found');

    return product;
  }
}
