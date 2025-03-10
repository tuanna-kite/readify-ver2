import {
  BadRequestException,
  ConflictException,
  forwardRef,
  Inject,
  Injectable,
} from '@nestjs/common';
import { In, Repository } from 'typeorm';
import { Bundle } from '../bundle.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateBundleDto } from '../dto/create-bundle.dto';
import { ProductsService } from '../../products/providers/products.service';

@Injectable()
export class BundlesService {
  constructor(
    @InjectRepository(Bundle)
    private readonly bundleRepository: Repository<Bundle>,
    @Inject(forwardRef(() => ProductsService))
    private readonly productsService: ProductsService,
  ) {}

  async findManyBySlugs(slugs: string[]): Promise<Bundle[]> {
    const bundles = await this.bundleRepository.find({
      where: {
        slug: In(slugs),
      },
    });

    if (bundles.length !== slugs.length) {
      throw new BadRequestException('Invalid bundles');
    }

    return bundles;
  }

  // Handle Create Bundle
  async create(createBundleDto: CreateBundleDto): Promise<Bundle> {
    // Check existing
    const existingBundle = await this.bundleRepository.findOneBy({
      slug: createBundleDto.slug,
    });

    if (existingBundle) {
      throw new ConflictException('Bundle already exists');
    }

    // Handle create bundle with products
    const products = createBundleDto.products
      ? await this.productsService.findManyBySlugs(createBundleDto.products)
      : undefined;

    const newBundle = this.bundleRepository.create({
      ...createBundleDto,
      products,
    });

    return await this.bundleRepository.save(newBundle);
  }
}
