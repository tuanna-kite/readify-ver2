import { forwardRef, Module } from '@nestjs/common';
import { SeriesService } from './providers/series.service';
import { SeriesController } from './series.controller';
import { AdminSeriesController } from './controllers/admin-series.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Series } from './entities/series.entity';
import { ProductsModule } from '../products/products.module';
import { JwtModule } from '@nestjs/jwt';
import JwtConfig from '../../configs/jwt.config';
import { UsersModule } from '../../identity/users/users.module';
import { SeriesRepository } from './repositories/series.repostory';
import { CatalogHelperService } from '../core/services/catalog-helper.service';
import { PaginationService } from '../../common/services/pagination.service';

@Module({
  controllers: [SeriesController, AdminSeriesController],
  providers: [
    SeriesService,
    SeriesRepository,
    PaginationService,
    CatalogHelperService,
  ],
  imports: [
    JwtModule.registerAsync(JwtConfig.asProvider()),
    UsersModule,
    TypeOrmModule.forFeature([Series]),
    forwardRef(() => ProductsModule),
  ],
  exports: [SeriesService],
})
export class SeriesModule {}
