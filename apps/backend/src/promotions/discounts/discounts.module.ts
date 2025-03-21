import { Module } from '@nestjs/common';
import { DiscountsService } from './providers/discounts.service';
import { DiscountsController } from './discounts.controller';
import { UsersModule } from '../../identity/users/users.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Discount } from './discount.entity';
import { ProductsModule } from '../../catalogs/products/products.module';

@Module({
  controllers: [DiscountsController],
  providers: [DiscountsService],
  imports: [TypeOrmModule.forFeature([Discount]), UsersModule, ProductsModule],
})
export class DiscountsModule {}
