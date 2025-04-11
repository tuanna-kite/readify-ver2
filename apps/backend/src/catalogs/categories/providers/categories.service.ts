import { ConflictException, Injectable } from '@nestjs/common';
import { Category } from '../entities/category.entity';
import { CreateCategoryDto } from '../dto/create-category.dto';
import { CategoryRepository } from '../repositories/category.repository';
import { CatalogHelperService } from '../../core/services/catalog-helper.service';
import { UpdateCategoryDto } from '../dto/update-category.dto';
import { BaseCatalogService } from '../../core/services/base-catalog.service';
import { FilterCategoryDto } from '../dto/filter-category.dto';
import { FindManyOptions, IsNull } from 'typeorm';

@Injectable()
export class CategoriesService extends BaseCatalogService<
  Category,
  CreateCategoryDto,
  UpdateCategoryDto,
  FilterCategoryDto,
  CategoryRepository
> {
  constructor(
    repository: CategoryRepository,
    catalogHelper: CatalogHelperService,
  ) {
    super(repository, catalogHelper, 'Category');
  }

  /**
   * Creates a new category.
   * If `parentCategory` slug is provided, links the category as a sub-category.
   */
  override async createOne(createDto: CreateCategoryDto): Promise<Category> {
    const { name, parentId } = createDto;

    if (createDto.slug) {
      const existing = await this.repository.findBySlug(createDto.slug)
      if (existing) {
        throw new ConflictException('Category already exists');
      }
    }

    let slug = createDto.slug;
    if (!createDto.slug) {
      slug = await this.createSlug(name);
    }

    let parent: Category | undefined = undefined;
    if (parentId) {
      parent = await this.findById(parentId);
    }

    return await this.repository.createOne({
      name,
      slug,
      parent,
    });
  }

  /**
   * Update category
   */
  override async updateOne(
    id: string,
    updateDto: UpdateCategoryDto,
  ): Promise<Category> {
    const category = await this.findById(id, {
      relations: ['parent'],
    });

    const name = updateDto.name ?? category.name;

    if (updateDto.slug) {
      const existing = await this.repository.findBySlug(updateDto.slug);
      if (existing) {
        throw new ConflictException('Category already exists');
      }
    }

    let slug = updateDto.slug ?? category.slug;
    if (updateDto.name && !updateDto.slug) {
      slug = await this.createSlug(updateDto.name);
    }

    const parent = updateDto.parentId
      ? await this.findById(updateDto.parentId)
      : category.parent;

    return this.repository.update(id, {
      slug,
      name,
      parent,
    });
  }

  protected customizeFilterOptions(
    options: FindManyOptions<Category>,
    filterDto: FilterCategoryDto,
  ): FindManyOptions<Category> {
    console.log(filterDto);
    if (filterDto.isParent) {
      options.where = {
        ...options.where,
        parentId: IsNull(),
      };
    } else if (filterDto.parentId) {
      options.where = {
        ...options.where,
        parentId: filterDto.parentId,
      };
    }
    return options;
  }
}
