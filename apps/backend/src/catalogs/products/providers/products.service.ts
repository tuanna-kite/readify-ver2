import {
  BadRequestException,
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
import { AuthorsService } from '../../authors/providers/authors/authors.service';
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

  async create(createProductDto: CreateProductDto): Promise<Product> {
    // Check existing
    const product = await this.productsRepository.findOne({
      where: {
        slug: createProductDto.slug,
      },
    });

    if (product) {
      throw new ConflictException('Product already exists');
    }

    // Check valid Categories
    const categories = await this.categoriesService.findManyBySlugs(
      createProductDto.categories,
    );

    // Check valid Author
    const author = await this.authorsService.findOneBySlug(
      createProductDto.author,
    );

    // Check valid Series
    const series = createProductDto.series
      ? await this.seriesService.findOneBySlug(createProductDto.series)
      : undefined;

    // Check valid Bundles
    const bundles = createProductDto.bundles
      ? await this.bundlesService.findManyBySlugs(createProductDto.bundles)
      : undefined;

    // Check valid Tags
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
    return await this.productsRepository.save(newProduct);
  }

  async findAll(): Promise<Product[]> {
    return await this.productsRepository.find();
  }

  async findManyBySlugs(slugs: string[]): Promise<Product[]> {
    const products = await this.productsRepository.find({
      where: {
        slug: In(slugs),
      },
    });

    if (products.length !== slugs.length) {
      throw new NotFoundException('Products invalid');
    }

    return products;
  }

  async findManyByIds(ids: string[]): Promise<Product[]> {
    const products = await this.productsRepository.find({
      where: {
        id: In(ids),
      },
    });

    if (products.length !== ids.length) {
      throw new NotFoundException('Products invalid');
    }

    return products;
  }
}
