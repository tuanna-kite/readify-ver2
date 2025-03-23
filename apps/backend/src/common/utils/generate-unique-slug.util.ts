import { Repository } from 'typeorm';
import { faker } from '@faker-js/faker';

/**
 * Generates a unique slug based on a base string by checking against a repository.
 *
 * @param name - The base name to generate the slug from.
 * @param repository - The TypeORM repository to check for slug existence.
 * @param field - The slug field name in the entity (default: 'slug').
 * @returns A unique slug string.
 */
export async function generateUniqueSlug<T extends Record<string, any>>(
  name: string,
  repository: Repository<T>,
  field: keyof T = 'slug',
): Promise<string> {
  const baseSlug = faker.helpers.slugify(name).toLowerCase();
  let slug = baseSlug;
  let exists = await repository.findOneBy({ [field]: slug } as any);
  let suffix = 1;

  while (exists) {
    slug = `${baseSlug}-${suffix++}`;
    exists = await repository.findOneBy({ [field]: slug } as any);
  }

  return slug;
}
