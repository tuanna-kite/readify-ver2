import { Module } from '@nestjs/common';
import { ProductsModule } from './products/products.module';
import { CategoriesModule } from './categories/categories.module';
import { AuthorsModule } from './authors/authors.module';
import { TagsModule } from './tags/tags.module';
import { SeriesModule } from './series/series.module';
import { BundlesModule } from './bundles/bundles.module';
import { CatalogHelperService } from './core/services/catalog-helper.service';
import { ReviewModule } from './reviews/review.module';

@Module({
  providers: [CatalogHelperService],
  imports: [
    ProductsModule,
    CategoriesModule,
    AuthorsModule,
    TagsModule,
    SeriesModule,
    BundlesModule,
    ReviewModule
  ],
  exports: [
    ProductsModule,
    CategoriesModule,
    AuthorsModule,
    TagsModule,
    SeriesModule,
    BundlesModule,
    ReviewModule
  ],
})
export class CatalogsModule {}
