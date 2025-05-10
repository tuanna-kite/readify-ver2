import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import JwtConfig from '../../configs/jwt.config';
import { UsersModule } from '../../identity/users/users.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PaginationService } from '../../common/services/pagination.service';
import { FavoriteController } from './favorite.controller';
import { FavoriteService } from './services/favorite.service';
import { Favorite } from './entities/favorite.entity';
import { FavoriteRepository } from './repositories/favorite.repository';
import { ProductsModule } from '../../catalogs/products/products.module';

@Module({
  imports: [
    JwtModule.registerAsync(JwtConfig.asProvider()),
    UsersModule,
    TypeOrmModule.forFeature([Favorite]),
    ProductsModule,
  ],
  controllers: [FavoriteController],
  providers: [FavoriteService, FavoriteRepository, PaginationService],
  exports: [FavoriteService],
})
export class FavoriteModule {}
