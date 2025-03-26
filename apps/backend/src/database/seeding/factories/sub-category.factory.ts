import { faker } from '@faker-js/faker';
import { Category } from '../../../catalogs/categories/entites/category.entity';
import { Repository } from 'typeorm';
import { generateUniqueSlug } from '../../../common/utils/generate-unique-slug.util';

/**
 * Async factory to generate a sub-category with a unique slug.
 *
 * @param {Category} parent - The parent category for the sub-category.
 * @param {Repository<Category>} categoryRepository - The TypeORM repository for Category.
 * @returns {Promise<Partial<Category>>} A valid sub-category object.
 */
export const subCategoryFactory = async (
  parent: Category,
  categoryRepository: Repository<Category>,
): Promise<Partial<Category>> => {
  const category = new Category();

  category.name = faker.commerce.department();
  category.slug = await generateUniqueSlug(category.name, categoryRepository);
  category.parentCategory = parent;
  return category;
};
