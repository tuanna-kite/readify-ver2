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
      description: createDto.description,
    });
  }

  /**
   * Update category
   */
  override async updateOne(
    id: string,
    updateDto: UpdateCategoryDto,
  ): Promise<Category> {
    const category = await this.findById(id, { relations: ['parent'] });
  
    const name = updateDto.name ?? category.name;
  
    let slug: string;
    if (updateDto.slug) {
      if (updateDto.slug !== category.slug) {
        const existing = await this.repository.findBySlug(updateDto.slug);
        if (existing) {
          throw new ConflictException('Category already exists');
        }
      }
      slug = updateDto.slug;
    } else if (updateDto.name && updateDto.name !== category.name) {
      slug = await this.createSlug(updateDto.name);
    } else {
      slug = category.slug;
    }
  
    let parent: Category | undefined = category.parent;
    if (updateDto.parentId !== undefined) {
      parent = updateDto.parentId
        ? await this.findById(updateDto.parentId)
        : undefined;
    }
  
    return this.repository.update(id, {
      name,
      slug,
      description: updateDto.description ?? category.description,
      parent,
    });
  }
  

  protected customizeFilterOptions(
    options: FindManyOptions<Category>,
    filterDto: FilterCategoryDto,
  ): FindManyOptions<Category> {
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

  async deleteOne(id: string): Promise<Category> {
    return this.repository.softDelete(id);
  }
}
