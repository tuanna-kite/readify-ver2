import { Module } from '@nestjs/common';
import { CategoriesController } from './categories.controller';
import { CategoriesService } from './providers/categories.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Category } from './category.entity';
import { JwtModule } from '@nestjs/jwt';
import JwtConfig from '../../configs/jwt.config';
import { UsersModule } from '../../identity/users/users.module';

@Module({
  controllers: [CategoriesController],
  providers: [CategoriesService],
  imports: [
    TypeOrmModule.forFeature([Category]),
    JwtModule.registerAsync(JwtConfig.asProvider()),
    UsersModule,
  ],
  exports: [CategoriesService],
})
export class CategoriesModule {}
