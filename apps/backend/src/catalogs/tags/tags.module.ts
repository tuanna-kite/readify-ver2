import { Module } from '@nestjs/common';
import { TagsController } from './tags.controller';
import { TagsService } from './providers/tags.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Tag } from './tag.entity';
import { AdminTagsController } from './controllers/admin-tags.controller';
import { JwtModule } from '@nestjs/jwt';
import JwtConfig from '../../configs/jwt.config';
import { UsersModule } from '../../identity/users/users.module';

@Module({
  controllers: [TagsController, AdminTagsController],
  providers: [TagsService],
  exports: [TagsService],
  imports: [
    TypeOrmModule.forFeature([Tag]),
    JwtModule.registerAsync(JwtConfig.asProvider()),
    UsersModule,
  ],
})
export class TagsModule {}
