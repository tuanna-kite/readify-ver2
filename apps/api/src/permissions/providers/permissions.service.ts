import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { In, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Permission } from '../permission.entity';
import { CreatePermissionDto } from '../dto/create-permission.dto';

@Injectable()
export class PermissionsService {
  constructor(
    @InjectRepository(Permission)
    private readonly permissionsRepository: Repository<Permission>,
  ) {}

  async create(createPermissionDto: CreatePermissionDto): Promise<Permission> {
    const permission = await this.permissionsRepository.findOneBy({
      slug: createPermissionDto.slug,
    });

    if (permission) {
      throw new ConflictException('Permission already exists');
    }

    const newPermission =
      this.permissionsRepository.create(createPermissionDto);

    return this.permissionsRepository.save(newPermission);
  }

  async findAll(): Promise<Permission[]> {
    return this.permissionsRepository.find();
  }

  async findOne(slug: string): Promise<Permission> {
    const permission = await this.permissionsRepository.findOneBy({
      slug,
    });

    if (!permission) {
      throw new NotFoundException('Permission not found');
    }

    return permission;
  }

  async findManyBySlugs(slugs: string[]): Promise<Permission[]> {
    return await this.permissionsRepository.find({
      where: {
        slug: In(slugs),
      },
    });
  }
}
