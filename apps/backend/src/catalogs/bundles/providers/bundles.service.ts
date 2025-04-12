import {
  ConflictException,
  forwardRef,
  Inject,
  Injectable,
} from '@nestjs/common';
import { Bundle } from '../entities/bundle.entity';
import { CreateBundleDto } from '../dto/create-bundle.dto';
import { ProductsService } from '../../products/providers/products.service';
import { BundleRepository } from '../repositories/bundle.repository';
import { CatalogHelperService } from '../../core/services/catalog-helper.service';
import { UpdateBundleDto } from '../dto/update-bundle.dto';
import { BaseCatalogService } from '../../core/services/base-catalog.service';
import { FilterBundleDto } from '../dto/filter-bundle.dto';
import { FindOptionsSelect } from 'typeorm';

@Injectable()
export class BundlesService extends BaseCatalogService<
  Bundle,
  CreateBundleDto,
  UpdateBundleDto,
  FilterBundleDto,
  BundleRepository
> {
  constructor(
    repository: BundleRepository,
    catalogHelper: CatalogHelperService,
    @Inject(forwardRef(() => ProductsService))
    private readonly productsService: ProductsService,
  ) {
    super(repository, catalogHelper, 'Bundle');
  }

  /**
   * Creates a new bundle with associated products.
   *
   * @param {CreateBundleDto} createDto - DTO containing bundle details.
   * @returns {Promise<Bundle>} - The created bundle.
   */
  override async createOne(createDto: CreateBundleDto): Promise<Bundle> {
    let slug = createDto.slug;
    if (createDto.slug) {
      const existingBundle = await this.repository.findBySlug(createDto.slug);

      if (existingBundle) {
        throw new ConflictException('Bundle already exists');
      }
    }

    if (!createDto.slug) {
      slug = await this.createSlug(createDto.name, createDto.slug);
    }

    const products = createDto.products?.length
      ? await this.productsService.findByIds(createDto.products)
      : [];

    // TODO: Handle add discounts
    // const discounts = [];

    return await this.repository.createOne({
      name: createDto.name,
      slug,
      products,
    });
  }

  override async updateOne(
    id: string,
    updateDto: UpdateBundleDto,
  ): Promise<Bundle> {
    const bundle = await this.findById(id);

    if (updateDto.slug) {
      const existing = await this.repository.findBySlug(updateDto.slug);
      if (existing) {
        throw new ConflictException('Category already exists');
      }
    }

    let slug = updateDto.slug ?? bundle.slug;
    if (updateDto.name && !updateDto.slug) {
      slug = await this.createSlug(updateDto.name);
    }

    const products = updateDto.products?.length
      ? await this.productsService.findByIds(updateDto.products)
      : bundle.products;

    const name = updateDto.name ?? bundle.name;

    return this.repository.update(id, {
      slug,
      name,
      products,
    });
  }

  /**
   * Override getRelations
   */
  protected override getRelations(): string[] {
    return ['products'];
  }

  /**
   * Override getSelect
   */
  protected override getSelect(): FindOptionsSelect<Bundle> {
    return {
      id: true,
      slug: true,
      products: {
        id: true,
        name: true,
        author: { id: true, name: true, slug: true },
        year: true,
        price: true,
        slug: true,
        categories: { name: true, slug: true, id: true },
      },
      name: true,
    };
  }
}
