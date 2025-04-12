// apps/backend/src/seeding/catalogs.seed.ts

import { NestFactory } from '@nestjs/core';
import { DataSource, EntityManager } from 'typeorm';
import { AppModule } from '../../app.module';

import { Logger } from '@nestjs/common';
import { Category } from '../../catalogs/categories/entities/category.entity';
import { Product } from '../../catalogs/products/entities/product.entity';
import { Author } from '../../catalogs/authors/entities/author.entity';
import { Bundle } from '../../catalogs/bundles/entities/bundle.entity';
import { Series } from '../../catalogs/series/entities/series.entity';
import { Tag } from '../../catalogs/tags/tag.entity';
import { categoryFactory } from './factories/category.factory';
import { subCategoryFactory } from './factories/sub-category.factory';
import { authorFactory } from './factories/author.factory';
import { tagFactory } from './factories/tag.factory';
import { productFactory } from './factories/product.factory';
import { bundleFactory } from './factories/bundle.factory';
import { seriesFactory } from './factories/series.factory';

export const seedCatalogs = async (clearDatabase: boolean = true) => {
  const logger = new Logger('CatalogSeeding');
  logger.log('Starting catalog seeding process...');

  const app = await NestFactory.createApplicationContext(AppModule);
  const dataSource = app.get(DataSource);

  try {
    // If clearDatabase is true, drop all tables in the correct order
    if (clearDatabase) {
      await clearCatalogTables(dataSource);
    }

    // Start a transaction to ensure all seeding operations are atomic
    await dataSource.transaction(async (entityManager: EntityManager) => {
      const categoryRepo = entityManager.getRepository(Category);
      const productRepo = entityManager.getRepository(Product);
      const authorRepo = entityManager.getRepository(Author);
      const bundleRepo = entityManager.getRepository(Bundle);
      const seriesRepo = entityManager.getRepository(Series);
      const tagRepo = entityManager.getRepository(Tag);

      logger.log('Seeding categories...');
      // ================================
      // 1. Seed Categories
      // ================================
      const categories: Category[] = [];
      for (let i = 0; i < 10; i++) {
        const category = categoryRepo.create(
          await categoryFactory(categoryRepo),
        );
        categories.push(await categoryRepo.save(category));
      }

      logger.log('Seeding sub-categories...');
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

      logger.log('Seeding authors...');
      // ================================
      // 3. Seed Authors
      // ================================
      const authors: Author[] = [];
      for (let i = 0; i < 20; i++) {
        const author = authorRepo.create(await authorFactory(authorRepo));
        authors.push(await authorRepo.save(author));
      }

      logger.log('Seeding tags...');
      // ================================
      // 4. Seed Tags
      // ================================
      const tags: Tag[] = [];
      for (let i = 0; i < 30; i++) {
        const tag = tagRepo.create(await tagFactory(tagRepo));
        tags.push(await tagRepo.save(tag));
      }

      logger.log('Seeding products...');
      // ================================
      // 5. Seed Products
      // ================================
      const products: Product[] = [];
      for (let i = 0; i < 100; i++) {
        // Assign random tags to each product
        const productTags = tags
          .sort(() => 0.5 - Math.random())
          .slice(0, Math.floor(Math.random() * 5) + 1);

        const product = productRepo.create(
          await productFactory(
            productRepo,
            authors[i % authors.length],
            [categories[i % categories.length]],
            productTags,
          ),
        );
        products.push(await productRepo.save(product));
      }

      logger.log('Seeding bundles...');
      // ================================
      // 6. Seed Bundles
      // ================================
      for (let i = 0; i < 20; i++) {
        const bundle = bundleRepo.create(
          await bundleFactory(bundleRepo, products.slice(i * 5, i * 5 + 5)),
        );
        await bundleRepo.save(bundle);
      }

      logger.log('Seeding series...');
      // ================================
      // 7. Seed Series
      // ================================
      for (let i = 0; i < 20; i++) {
        const series = seriesRepo.create(
          await seriesFactory(seriesRepo, products.slice(i * 4, i * 4 + 4)),
        );
        await seriesRepo.save(series);
      }
    });

    logger.log('Catalog seeding completed successfully!');
  } catch (error) {
    logger.error(`Catalog seeding failed: ${error.message}`, error.stack);
    throw error;
  } finally {
    await app.close();
  }
};

/**
 * Clears all catalog tables in the correct order to respect foreign key constraints
 */
async function clearCatalogTables(dataSource: DataSource): Promise<void> {
  const logger = new Logger('CatalogSeeding');
  logger.log('Clearing existing catalog data...');

  const queryRunner = dataSource.createQueryRunner();

  try {
    await queryRunner.connect();
    await queryRunner.startTransaction();

    // Disable foreign key checks for the duration of the clearing
    if (
      dataSource.options.type === 'mysql' ||
      dataSource.options.type === 'mariadb'
    ) {
      await queryRunner.query('SET FOREIGN_KEY_CHECKS = 0;');
    } else if (dataSource.options.type === 'postgres') {
      // For PostgreSQL, we need to truncate tables with cascade
      await queryRunner.query(
        "DO $$DECLARE r record;BEGIN FOR r IN SELECT tablename FROM pg_tables WHERE schemaname = current_schema() AND tablename IN ('product_tags_tag', 'product_categories_category', 'bundle_products_product', 'products', 'bundles', 'series', 'tags', 'authors', 'categories') LOOP EXECUTE 'TRUNCATE TABLE ' || quote_ident(r.tablename) || ' CASCADE'; END LOOP;END$$;",
      );
      await queryRunner.commitTransaction();
      return;
    } else if (dataSource.options.type === 'sqlite') {
      await queryRunner.query('PRAGMA foreign_keys = OFF;');
    }

    // Drop tables in order based on dependencies
    // First, clear junction tables
    logger.log('Clearing junction tables...');
    await queryRunner.query('DELETE FROM product_tags_tag');
    await queryRunner.query('DELETE FROM product_categories_category');
    await queryRunner.query('DELETE FROM bundle_products_product');

    // Then clear main entity tables in the correct order
    logger.log('Clearing main catalog tables...');
    await queryRunner.query('DELETE FROM products');
    await queryRunner.query('DELETE FROM bundles');
    await queryRunner.query('DELETE FROM series');
    await queryRunner.query('DELETE FROM tags');
    await queryRunner.query('DELETE FROM authors');

    // Clear categories last (child categories first, then parent categories)
    logger.log('Clearing category tables...');
    await queryRunner.query('UPDATE categories SET parent_category_id = NULL');
    await queryRunner.query('DELETE FROM categories');

    // Re-enable foreign key checks
    if (
      dataSource.options.type === 'mysql' ||
      dataSource.options.type === 'mariadb'
    ) {
      await queryRunner.query('SET FOREIGN_KEY_CHECKS = 1;');
    } else if (dataSource.options.type === 'sqlite') {
      await queryRunner.query('PRAGMA foreign_keys = ON;');
    }

    await queryRunner.commitTransaction();
    logger.log('Database cleared successfully.');
  } catch (error) {
    await queryRunner.rollbackTransaction();
    logger.error(`Error clearing database: ${error.message}`, error.stack);
    throw new Error(`Failed to clear database: ${error.message}`);
  } finally {
    await queryRunner.release();
  }
}

// Allow running the seed directly from command line
if (require.main === module) {
  seedCatalogs()
    .then(() => {
      console.log('Catalog seeding completed.');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Catalog seeding failed:', error);
      process.exit(1);
    });
}
