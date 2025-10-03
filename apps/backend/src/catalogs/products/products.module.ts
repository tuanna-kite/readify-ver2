import { forwardRef, Module } from '@nestjs/common';
import { ProductsController } from './products.controller';
import { AdminProductsController } from './controllers/admin-products.controller';
import { ProductsService } from './providers/products.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './entities/product.entity';
import { CategoriesModule } from '../categories/categories.module';
import { SeriesModule } from '../series/series.module';
import { BundlesModule } from '../bundles/bundles.module';
import { AuthorsModule } from '../authors/authors.module';
import { TagsModule } from '../tags/tags.module';
import { JwtModule } from '@nestjs/jwt';
import JwtConfig from '../../configs/jwt.config';
import { UsersModule } from '../../identity/users/users.module';
import { PaginationService } from '../../common/services/pagination.service';
import { CatalogHelperService } from '../core/services/catalog-helper.service';
import { ProductRepository } from './repositories/product.repository';

@Module({
  controllers: [ProductsController, AdminProductsController],
  providers: [
    ProductsService,
    ProductRepository,
    CatalogHelperService,
    PaginationService,
  ],
  imports: [
    JwtModule.registerAsync(JwtConfig.asProvider()),
    TypeOrmModule.forFeature([Product]),
    forwardRef(() => SeriesModule),
    forwardRef(() => BundlesModule),
    CategoriesModule,
    AuthorsModule,
    TagsModule,
    UsersModule,
  ],
  exports: [ProductsService],
})
export class ProductsModule {}
