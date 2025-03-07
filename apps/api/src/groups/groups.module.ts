import { Module } from '@nestjs/common';
import { GroupsController } from './groups.controller';
import { GroupsService } from './providers/groups.service';
import { Group } from './group.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PermissionsModule } from '../permissions/permissions.module';
import { UsersModule } from '../users/users.module';

@Module({
  controllers: [GroupsController],
  providers: [GroupsService],
  imports: [TypeOrmModule.forFeature([Group]), PermissionsModule, UsersModule],
})
export class GroupsModule {}
