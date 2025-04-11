import { forwardRef, Module } from '@nestjs/common';
import { BundlesService } from './providers/bundles.service';
import { BundlesController } from './bundles.controller';
import { Bundle } from './entities/bundle.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductsModule } from '../products/products.module';
import { JwtModule } from '@nestjs/jwt';
import JwtConfig from '../../configs/jwt.config';
import { UsersModule } from '../../identity/users/users.module';
import { BundleRepository } from './repositories/bundle.repository';
import { CatalogHelperService } from '../core/services/catalog-helper.service';
import { PaginationService } from '../../common/services/pagination.service';

@Module({
  controllers: [BundlesController],
  providers: [
    BundlesService,
    CatalogHelperService,
    BundleRepository,
    PaginationService,
  ],
  imports: [
    JwtModule.registerAsync(JwtConfig.asProvider()),
    UsersModule,
    TypeOrmModule.forFeature([Bundle]),
    forwardRef(() => ProductsModule),
  ],
  exports: [BundlesService],
})
export class BundlesModule {}
