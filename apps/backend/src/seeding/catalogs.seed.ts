import { DataSource } from 'typeorm';
import { Category } from '../catalogs/categories/category.entity';
import { Product } from '../catalogs/products/product.entity';
import { Author } from '../catalogs/authors/author.entity';
import { Bundle } from '../catalogs/bundles/bundle.entity';
import { Series } from '../catalogs/series/series.entity';
import { categoryFactory } from './factories/category.factory';
import { subCategoryFactory } from './factories/sub-category.factory';
import { authorFactory } from './factories/author.factory';
import { productFactory } from './factories/product.factory';
import { bundleFactory } from './factories/bundle.factory';
import { seriesFactory } from './factories/series.factory';
import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';

export const seedCatalogs = async () => {
  const app = await NestFactory.createApplicationContext(AppModule);
  const dataSource = app.get(DataSource);

  const categoryRepo = dataSource.getRepository(Category);
  const productRepo = dataSource.getRepository(Product);
  const authorRepo = dataSource.getRepository(Author);
  const bundleRepo = dataSource.getRepository(Bundle);
  const seriesRepo = dataSource.getRepository(Series);

  // ================================
  // 1. Seed Categories
  // ================================
  const categories: Category[] = [];
  for (let i = 0; i < 10; i++) {
    const category = categoryRepo.create(await categoryFactory(categoryRepo));
    categories.push(await categoryRepo.save(category));
  }

  // ================================
  // 2. Seed Sub-Categories
  // ================================
  for (const parent of categories) {
    for (let j = 0; j < 5; j++) {
      const subCategory = categoryRepo.create(
        await subCategoryFactory(parent, categoryRepo),
      );
      await categoryRepo.save(subCategory);
    }
  }

  // ================================
  // 3. Seed Authors
  // ================================
  const authors: Author[] = [];
  for (let i = 0; i < 20; i++) {
    const author = authorRepo.create(await authorFactory(authorRepo));
    authors.push(await authorRepo.save(author));
  }

  // ================================
  // 4. Seed Products
  // ================================
  const products: Product[] = [];
  for (let i = 0; i < 100; i++) {
    const product = productRepo.create(
      await productFactory(productRepo, authors[i % authors.length], [
        categories[i % categories.length],
      ]),
    );
    products.push(await productRepo.save(product));
  }

  // ================================
  // 5. Seed Bundles
  // ================================
  for (let i = 0; i < 20; i++) {
    const bundle = bundleRepo.create(
      await bundleFactory(bundleRepo, products.slice(i * 5, i * 5 + 5)),
    );
    await bundleRepo.save(bundle);
  }

  // ================================
  // 6. Seed Series
  // ================================
  for (let i = 0; i < 20; i++) {
    const series = seriesRepo.create(
      await seriesFactory(seriesRepo, products.slice(i * 4, i * 4 + 4)),
    );
    await seriesRepo.save(series);
  }
};

void seedCatalogs().then(() => {
  console.log('✅ Catalogs seeding complete');
  process.exit(0);
});
