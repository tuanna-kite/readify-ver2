import { Module } from '@nestjs/common';
import { PermissionsController } from './permissions.controller';
import { PermissionsService } from './providers/permissions.service';
import { PermissionsSeederProvider } from './providers/permissions-seeder.provider';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Permission } from './permission.entity';

@Module({
  controllers: [PermissionsController],
  providers: [PermissionsService, PermissionsSeederProvider],
  imports: [TypeOrmModule.forFeature([Permission])],
  exports: [PermissionsService],
})
export class PermissionsModule {}
