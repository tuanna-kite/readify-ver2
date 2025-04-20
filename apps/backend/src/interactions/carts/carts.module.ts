import { Module } from '@nestjs/common';
import { CartsService } from './services/carts.service';
import { CartsController } from './carts.controller';
import { CartItem } from './entities/card-item.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import JwtConfig from '../../configs/jwt.config';
import { UsersModule } from '../../identity/users/users.module';
import { SeriesModule } from '../../catalogs/series/series.module';
import { BundlesModule } from '../../catalogs/bundles/bundles.module';
import { ProductsModule } from '../../catalogs/products/products.module';
import { PromotionsModule } from '../../promotions/promotions.module';
import { PaginationService } from '../../common/services/pagination.service';
import { CartItemRepository } from './repositories/cart-item.repository';

@Module({
  controllers: [CartsController],
  providers: [CartsService, CartItemRepository, PaginationService],
  imports: [
    TypeOrmModule.forFeature([CartItem]),
    JwtModule.registerAsync(JwtConfig.asProvider()),
    UsersModule,
    ProductsModule,
    SeriesModule,
    BundlesModule,
    PromotionsModule,
  ],
})
export class CartsModule {}
