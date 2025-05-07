import { Module } from '@nestjs/common';
import { ReviewModule } from './reviews/review.module';
import { FavoriteModule } from './favorites/favorite.module';
import { ReadProgressModule } from './read-progress/read-progress.module';

@Module({
  providers: [],
  imports: [
    ReadProgressModule,
    ReviewModule,
    FavoriteModule
  ],
  exports: [
    ReadProgressModule,
    ReviewModule,
    FavoriteModule
  ],
})
export class InteractionModule {}
