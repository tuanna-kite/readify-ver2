import { forwardRef, Module } from '@nestjs/common';
import { SeriesService } from './providers/series.service';
import { SeriesController } from './series.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Series } from './series.entity';
import { ProductsModule } from '../products/products.module';

@Module({
  controllers: [SeriesController],
  providers: [SeriesService],
  imports: [
    TypeOrmModule.forFeature([Series]),
    forwardRef(() => ProductsModule),
  ],
  exports: [SeriesService],
})
export class SeriesModule {}
