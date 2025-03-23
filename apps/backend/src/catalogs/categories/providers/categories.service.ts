import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { Category } from '../category.entity';
import { CreateCategoryDto } from '../dto/create-category.dto';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
  ) {}

  /**
   * Creates a new category.
   * If `parentCategory` slug is provided, links the category as a sub-category.
   *
   * @param {CreateCategoryDto} createCategoryDto - The DTO containing name, slug, and optional parentCategory.
   * @returns {Promise<Category>} The newly created category.
   * @throws {ConflictException} If the category slug already exists.
   * @throws {NotFoundException} If the provided parent category does not exist.
   */
  async create(createCategoryDto: CreateCategoryDto): Promise<Category> {
    const { name, slug, parentCategory: parentSlug } = createCategoryDto;

    const existing = await this.categoryRepository.findOneBy({ slug });
    if (existing) {
      throw new ConflictException('Category already exists');
    }

    let parent: Category | undefined | null;
    if (parentSlug) {
      parent = await this.categoryRepository.findOneBy({ slug: parentSlug });
      if (!parent) {
        throw new NotFoundException('Parent category does not exist');
      }
    }

    const newCategory = this.categoryRepository.create({
      name,
      slug,
      parentCategory: parent ?? undefined,
    });

    return this.categoryRepository.save(newCategory);
  }

  /**
   * Finds a single category by its slug.
   *
   * @param {string} slug - The slug of the category.
   * @returns {Promise<Category>} The found category.
   * @throws {NotFoundException} If no category is found.
   */
  async findOneBySlug(slug: string): Promise<Category> {
    const category = await this.categoryRepository.findOneBy({ slug });

    if (!category) {
      throw new NotFoundException('Category not found');
    }

    return category;
  }

  /**
   * Finds multiple categories by their slugs.
   *
   * @param {string[]} slugs - Array of slugs to search for.
   * @returns {Promise<Category[]>} The list of matching categories.
   * @throws {BadRequestException} If any provided slug is invalid.
   */
  async findManyBySlugs(slugs: string[]): Promise<Category[]> {
    const categories = await this.categoryRepository.find({
      where: { slug: In(slugs) },
    });

    if (categories.length !== slugs.length) {
      throw new BadRequestException('Invalid categories');
    }

    return categories;
  }
}
