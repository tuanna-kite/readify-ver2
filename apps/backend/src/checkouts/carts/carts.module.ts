import { Module } from '@nestjs/common';
import { CartsService } from './providers/carts.service';
import { CartsController } from './carts.controller';
import { Cart } from './cart.entity';
import { CartItem } from '../cart-items/card-item.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  controllers: [CartsController],
  providers: [CartsService],
  imports: [TypeOrmModule.forFeature([Cart, CartItem])],
})
export class CartsModule {}
