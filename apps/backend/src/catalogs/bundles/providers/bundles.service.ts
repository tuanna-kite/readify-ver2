import {
  BadRequestException,
  ConflictException,
  forwardRef,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { In, Repository } from 'typeorm';
import { Bundle } from '../bundle.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateBundleDto } from '../dto/create-bundle.dto';
import { ProductsService } from '../../products/providers/products.service';
import { Product } from '../../products/product.entity';

@Injectable()
export class BundlesService {
  constructor(
    @InjectRepository(Bundle)
    private readonly bundleRepository: Repository<Bundle>,

    @Inject(forwardRef(() => ProductsService))
    private readonly productsService: ProductsService,
  ) {}

  /**
   * Finds multiple bundles by their slugs.
   *
   * @param {string[]} slugs - The array of bundle slugs to search for.
   * @returns {Promise<Bundle[]>} - Array of matched bundles.
   *
   * @throws {BadRequestException} - If any slug does not match a bundle.
   */
  async findManyBySlugs(slugs: string[]): Promise<Bundle[]> {
    const bundles = await this.bundleRepository.find({
      where: { slug: In(slugs) },
    });

    if (bundles.length !== slugs.length) {
      throw new BadRequestException('Invalid bundles');
    }

    return bundles;
  }

  /**
   * Creates a new bundle with associated products.
   *
   * @param {CreateBundleDto} createBundleDto - DTO containing bundle details.
   * @returns {Promise<Bundle>} - The created bundle.
   *
   * @throws {ConflictException} - If the bundle slug already exists.
   * @throws {BadRequestException} - If provided product slugs are invalid.
   */
  async create(createBundleDto: CreateBundleDto): Promise<Bundle> {
    const existingBundle = await this.bundleRepository.findOneBy({
      slug: createBundleDto.slug,
    });

    if (existingBundle) {
      throw new ConflictException('Bundle already exists');
    }

    const products = createBundleDto.products?.length
      ? await this.productsService.findManyBySlugs(createBundleDto.products)
      : [];

    const newBundle = this.bundleRepository.create({
      ...createBundleDto,
      products,
    });

    return await this.bundleRepository.save(newBundle);
  }

  async findOneById(id: string): Promise<Bundle> {
    const bundle = await this.bundleRepository.findOne({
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

    if (!bundle) throw new NotFoundException('Product not found');

    return bundle;
  }
}
