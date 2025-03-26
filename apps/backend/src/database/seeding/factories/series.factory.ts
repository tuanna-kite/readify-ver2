import { faker } from '@faker-js/faker';
import { Series } from '../../../catalogs/series/entities/series.entity';
import { Product } from '../../../catalogs/products/entities/product.entity';
import { Repository } from 'typeorm';
import { generateUniqueSlug } from '../../../common/utils/generate-unique-slug.util';

export async function seriesFactory(
  seriesRepo: Repository<Series>,
  products: Product[],
): Promise<Series> {
  const series = new Series();
  series.name = faker.commerce.productAdjective() + ' Series';
  series.slug = await generateUniqueSlug(series.name, seriesRepo);
  series.description = faker.lorem.paragraph();
  series.products = faker.helpers.arrayElements(products, 5);
  return series;
}
