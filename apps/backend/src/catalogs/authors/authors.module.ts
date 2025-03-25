import { Module } from '@nestjs/common';
import { Author } from './entities/author.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthorsController } from './authors.controller';
import { AuthorsService } from './providers/authors.service';
import { JwtModule } from '@nestjs/jwt';
import JwtConfig from '../../configs/jwt.config';
import { UsersModule } from '../../identity/users/users.module';
import { AuthorRepository } from './repositories/author.repository';
import { PaginationService } from '../../common/services/pagination.service';
import { CatalogHelperService } from '../core/services/catalog-helper.service';

@Module({
  imports: [
    JwtModule.registerAsync(JwtConfig.asProvider()),
    UsersModule,
    TypeOrmModule.forFeature([Author]),
  ],
  controllers: [AuthorsController],
  providers: [
    AuthorsService,
    AuthorRepository,
    PaginationService,
    CatalogHelperService,
  ],
  exports: [AuthorsService],
})
export class AuthorsModule {}
