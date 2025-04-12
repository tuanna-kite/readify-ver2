import { faker } from '@faker-js/faker';
import { Category } from '../../../catalogs/categories/entities/category.entity';
import { Repository } from 'typeorm';
import { generateUniqueSlug } from '../../../common/utils/generate-unique-slug.util';

/**
 * Asynchronously generates a category with a unique slug.
 *
 * @param {Repository<Category>} categoryRepository - The TypeORM repository for Category.
 * @returns {Promise<Category>} - A new category entity with a unique slug.
 */
export async function categoryFactory(
  categoryRepository: Repository<Category>,
): Promise<Category> {
  const category = new Category();

  category.name = faker.commerce.department();
  category.slug = await generateUniqueSlug(category.name, categoryRepository);

  return category;
}
