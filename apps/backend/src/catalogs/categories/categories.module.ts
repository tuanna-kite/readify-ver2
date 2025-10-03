import { Module } from '@nestjs/common';
import { CategoriesController } from './categories.controller';
import { CategoriesService } from './providers/categories.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Category } from './entities/category.entity';
import { JwtModule } from '@nestjs/jwt';
import JwtConfig from '../../configs/jwt.config';
import { UsersModule } from '../../identity/users/users.module';
import { CategoryRepository } from './repositories/category.repository';
import { CatalogHelperService } from '../core/services/catalog-helper.service';
import { PaginationService } from '../../common/services/pagination.service';
import { AdminCategoriesController } from './controllers/admin-categories.controller';

@Module({
  controllers: [CategoriesController, AdminCategoriesController],
  providers: [
    CategoriesService,
    CategoryRepository,
    CatalogHelperService,
    PaginationService,
  ],
  imports: [
    TypeOrmModule.forFeature([Category]),
    JwtModule.registerAsync(JwtConfig.asProvider()),
    UsersModule,
  ],
  exports: [CategoriesService],
})
export class CategoriesModule {}
