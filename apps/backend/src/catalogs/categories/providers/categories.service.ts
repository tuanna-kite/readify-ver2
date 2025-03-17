import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateCategoryDto } from '../dto/create-category.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Category } from '../category.entity';
import { In, Repository } from 'typeorm';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
  ) {}

  async create(createCategoryDto: CreateCategoryDto) {
    // Check existing
    const category = await this.categoryRepository.findOneBy({
      slug: createCategoryDto.slug,
    });

    if (category) {
      throw new ConflictException('Category already exists');
    }

    // If sub category, check existing parent category
    let parentCategory: Category | null = null;

    if (createCategoryDto.parentCategory) {
      parentCategory = await this.categoryRepository.findOneBy({
        slug: createCategoryDto.parentCategory,
      });
      if (!parentCategory) {
        throw new NotFoundException('Parent category does not exist');
      }
    }

    // Create and save
    const newCategory = new Category();
    newCategory.name = createCategoryDto.name;
    newCategory.slug = createCategoryDto.slug;

    if (parentCategory) {
      newCategory.parentCategory = parentCategory;
    }

    return await this.categoryRepository.save(newCategory);
  }

  async findOneBySlug(slug: string): Promise<Category> {
    const category = await this.categoryRepository.findOneBy({ slug });

    if (!category) {
      throw new NotFoundException('Category not found');
    }

    return category;
  }

  async findManyBySlugs(slugs: string[]): Promise<Category[]> {
    const categories = await this.categoryRepository.find({
      where: {
        slug: In(slugs),
      },
    });

    if (categories.length !== slugs.length) {
      throw new BadRequestException('Invalid categories');
    }

    return categories;
  }
}
