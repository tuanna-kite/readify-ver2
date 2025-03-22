import { faker } from '@faker-js/faker';
import { Product } from '../../catalogs/products/product.entity';
import { Author } from '../../catalogs/authors/author.entity';
import { Category } from '../../catalogs/categories/category.entity';
import { generateUniqueSlug } from '../../common/utils/generate-unique-slug.util';
import { Repository } from 'typeorm';

export async function productFactory(
  productRepo: Repository<Product>,
  author: Author,
  categories: Category[],
): Promise<Product> {
  const product = new Product();
  product.title = faker.commerce.productName();
  product.slug = await generateUniqueSlug(product.title, productRepo);
  product.shortDescription = faker.lorem.sentence();
  product.description = faker.lorem.paragraphs(2);
  product.price = Math.round(
    +faker.commerce.price({ min: 50000, max: 300000 }),
  );
  product.year = faker.date.anytime().getFullYear();
  product.author = author;
  product.categories = faker.helpers.arrayElements(categories, 2);
  return product;
}
