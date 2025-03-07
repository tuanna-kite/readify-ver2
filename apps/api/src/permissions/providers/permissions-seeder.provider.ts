import { Injectable, OnModuleInit } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Permission } from '../permission.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { PERMISSION_LIST } from '../constants/permission-list';

@Injectable()
export class PermissionsSeederProvider implements OnModuleInit {
  constructor(
    @InjectRepository(Permission)
    private readonly permissionsRepository: Repository<Permission>,
  ) {}

  async onModuleInit() {
    for (const permission of PERMISSION_LIST) {
      const found = await this.permissionsRepository.findOneBy({
        slug: permission.slug,
      });

      if (!found) {
        const newPermission = this.permissionsRepository.create(permission);
        await this.permissionsRepository.save(newPermission);
      }
    }
  }
}
