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
import { JwtModule } from '@nestjs/jwt';
import JwtConfig from '../../configs/jwt.config';
import { UsersModule } from '../../identity/users/users.module';

@Module({
  controllers: [ProductsController],
  providers: [ProductsService],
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
