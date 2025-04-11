import { faker } from '@faker-js/faker';
import { Bundle } from '../../../catalogs/bundles/entities/bundle.entity';
import { Product } from '../../../catalogs/products/entities/product.entity';
import { generateUniqueSlug } from '../../../common/utils/generate-unique-slug.util';
import { Repository } from 'typeorm';

export async function bundleFactory(
  bundleRepo: Repository<Bundle>,
  products: Product[],
): Promise<Bundle> {
  const bundle = new Bundle();
  bundle.name = faker.commerce.productAdjective() + ' Bundle';
  bundle.slug = await generateUniqueSlug(bundle.name, bundleRepo);
  bundle.discount = faker.number.int({ min: 5, max: 50 });
  bundle.products = faker.helpers.arrayElements(products, 5);
  return bundle;
}
