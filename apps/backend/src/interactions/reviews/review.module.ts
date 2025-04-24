import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import JwtConfig from '../../configs/jwt.config';
import { UsersModule } from '../../identity/users/users.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PaginationService } from '../../common/services/pagination.service';
import { Review } from './entities/review.entity';
import { ReviewController } from './review.controller';
import { ReviewService } from './services/review.service';
import { ReviewRepository } from './repositories/review.repository';

@Module({
  imports: [
    JwtModule.registerAsync(JwtConfig.asProvider()),
    UsersModule,
    TypeOrmModule.forFeature([Review]),
  ],
  controllers: [ReviewController],
  providers: [
    ReviewService,
    ReviewRepository,
    PaginationService,
  ],
  exports: [ReviewService],
})
export class ReviewModule {}