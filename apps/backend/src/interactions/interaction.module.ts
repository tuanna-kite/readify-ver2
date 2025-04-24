import { Module } from '@nestjs/common';
import { ReviewModule } from './reviews/review.module';
import { FavoriteModule } from './favorites/favorite.module';

@Module({
  providers: [],
  imports: [
    ReviewModule,
    FavoriteModule
  ],
  exports: [
    ReviewModule,
    FavoriteModule
  ],
})
export class InteractionModule {}
