import { forwardRef, Module } from '@nestjs/common';
import { ProductsController } from './products.controller';
import { ProductsService } from './providers/products.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './product.entity';
import { CategoriesModule } from '../categories/categories.module';
import { SeriesModule } from '../series/series.module';
import { BundlesModule } from '../bundles/bundles.module';
import { AuthorsModule } from '../authors/authors.module';
import { TagsModule } from '../tags/tags.module';

@Module({
  controllers: [ProductsController],
  providers: [ProductsService],
  imports: [
    TypeOrmModule.forFeature([Product]),
    CategoriesModule,
    forwardRef(() => SeriesModule),
    forwardRef(() => BundlesModule),
    AuthorsModule,
    TagsModule,
  ],
  exports: [ProductsService],
})
export class ProductsModule {}
