import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import JwtConfig from '../../configs/jwt.config';
import { UsersModule } from '../../identity/users/users.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PaginationService } from '../../common/services/pagination.service';
import { ReadProgress } from './entities/read-progress.entity';
import { ReadProgressController } from './read-progress.controller';
import { ReadProgressRepository } from './repositories/read-progress.repository';
import { ReadProgressService } from './services/read-progress.service';

@Module({
  imports: [
    JwtModule.registerAsync(JwtConfig.asProvider()),
    UsersModule,
    TypeOrmModule.forFeature([ReadProgress]),
  ],
  controllers: [ReadProgressController],
  providers: [ReadProgressService, ReadProgressRepository, PaginationService],
  exports: [ReadProgressService],
})
export class ReadProgressModule {}
