import { faker } from '@faker-js/faker';
import { Repository } from 'typeorm';
import { Product } from '../../../catalogs/products/entities/product.entity';
import { Author } from '../../../catalogs/authors/entities/author.entity';
import { Category } from '../../../catalogs/categories/entities/category.entity';
import { Tag } from '../../../catalogs/tags/tag.entity';
import { EProductLabel } from '../../../catalogs/products/enums/product-label.enum';

export const productFactory = async (
  repository: Repository<Product>,
  author: Author,
  categories: Category[],
  tags: Tag[] = [], // Add tags parameter with default empty array
): Promise<Partial<Product>> => {
  const name = faker.commerce.productName();

  // Generate slug from title
  let slug = name
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '');

  // Check for duplicate slug
  const existingProduct = await repository.findOne({ where: { slug } });
  if (existingProduct) {
    slug = `${slug}-${faker.string.alphanumeric(4).toLowerCase()}`;
  }

  // Possible product labels
  const labels = Object.values(EProductLabel);
  const randomLabel =
    Math.random() > 0.7
      ? labels[Math.floor(Math.random() * labels.length)]
      : undefined;

  return {
    name,
    slug,
    summary: faker.commerce.productDescription(),
    description: faker.lorem.paragraphs({ min: 2, max: 5 }),
    price: parseInt(faker.commerce.price({ min: 50, max: 500 })) * 1000, // Price in smallest currency unit
    originalPrice: parseInt(faker.commerce.price({ min: 500, max: 600 })) * 1000, // Price in smallest currency unit
    year: faker.date
      .between({ from: '2018-01-01', to: '2024-12-31' })
      .getFullYear(),
    author,
    categories,
    tags, // Add tags to product
    label: randomLabel,
    thumbnail: 'https://cdn1.fahasa.com/media/catalog/product/8/9/8936066696463.jpg',
    file: '',
  };
};
