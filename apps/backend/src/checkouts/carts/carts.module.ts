import { Module } from '@nestjs/common';
import { CartsService } from './services/carts.service';
import { CartsController } from './controllers/carts.controller';
import { Cart } from './entities/cart.entity';
import { CartItem } from './entities/card-item.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import JwtConfig from '../../configs/jwt.config';
import { UsersModule } from '../../identity/users/users.module';
import { SeriesModule } from '../../catalogs/series/series.module';
import { BundlesModule } from '../../catalogs/bundles/bundles.module';
import { ProductsModule } from '../../catalogs/products/products.module';
import { PromotionsModule } from '../../promotions/promotions.module';
import { CartPromotion } from './entities/cart-promotion.entity';
import { CartRepository } from './repositories/cart.repository';
import { PaginationService } from '../../common/services/pagination.service';

@Module({
  controllers: [CartsController],
  providers: [CartsService, CartRepository, PaginationService],
  imports: [
    TypeOrmModule.forFeature([Cart, CartItem, CartPromotion]),
    JwtModule.registerAsync(JwtConfig.asProvider()),
    UsersModule,
    ProductsModule,
    SeriesModule,
    BundlesModule,
    PromotionsModule,
  ],
})
export class CartsModule {}
