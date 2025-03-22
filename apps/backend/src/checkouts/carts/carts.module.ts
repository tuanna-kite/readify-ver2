import { Module } from '@nestjs/common';
import { CartsService } from './providers/carts.service';
import { CartsController } from './carts.controller';
import { Cart } from './cart.entity';
import { CartItem } from './card-item.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import JwtConfig from '../../configs/jwt.config';
import { UsersModule } from '../../identity/users/users.module';
import { SeriesModule } from '../../catalogs/series/series.module';
import { BundlesModule } from '../../catalogs/bundles/bundles.module';
import { ProductsModule } from '../../catalogs/products/products.module';

@Module({
  controllers: [CartsController],
  providers: [CartsService],
  imports: [
    TypeOrmModule.forFeature([Cart, CartItem]),
    JwtModule.registerAsync(JwtConfig.asProvider()),
    UsersModule,
    ProductsModule,
    SeriesModule,
    BundlesModule,
  ],
})
export class CartsModule {}
