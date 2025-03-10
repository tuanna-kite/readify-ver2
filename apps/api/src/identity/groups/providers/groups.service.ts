import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Group } from '../group.entity';
import { Repository } from 'typeorm';
import { CreateGroupDto } from '../dto/create-group.dto';
import { PermissionsService } from '../../permissions/providers/permissions.service';
import { Permission } from '../../permissions/permission.entity';
import { AddUsersToGroupDto } from '../dto/add-users-to-group.dto';
import { UsersService } from '../../users/providers/users.service';

@Injectable()
export class GroupsService {
  constructor(
    @InjectRepository(Group)
    private readonly groupsRepository: Repository<Group>,
    private readonly permissionsService: PermissionsService,
    private readonly usersService: UsersService,
  ) {}

  async createOne(createGroupDto: CreateGroupDto): Promise<Group> {
    // Check group existed
    const group = await this.groupsRepository.findOneBy({
      slug: createGroupDto.slug,
    });

    if (group) {
      throw new ConflictException('Group slug already exists');
    }

    // Check correct permissions in group
    const groupPermissions = createGroupDto.permissions;

    let permissions: Permission[] = [];

    if (groupPermissions && groupPermissions.length) {
      permissions =
        await this.permissionsService.findManyBySlugs(groupPermissions);

      if (permissions.length !== groupPermissions.length) {
        throw new NotFoundException('Wrong permissions for this group');
      }
    }

    const newGroup = new Group();
    newGroup.name = createGroupDto.name;
    newGroup.slug = createGroupDto.slug;

    if (permissions.length) {
      newGroup.permissions = permissions;
    }

    return this.groupsRepository.save(newGroup);
  }

  async findAll(): Promise<Group[]> {
    return this.groupsRepository.find();
  }

  async findOne(slug: string): Promise<Group> {
    const group = await this.groupsRepository.findOneBy({
      slug,
    });

    if (!group) {
      throw new NotFoundException('Group not found');
    }

    return group;
  }

  async addUsersToGroup(slug: string, addUserToGroupDto: AddUsersToGroupDto) {
    // Check existed
    const group = await this.groupsRepository.findOne({
      where: { slug },
      relations: ['users'],
    });

    if (!group) {
      throw new NotFoundException('Group not found');
    }

    // Check valid users
    const users = await this.usersService.findManyByIds(
      addUserToGroupDto.users,
    );

    if (users.length !== addUserToGroupDto.users.length) {
      throw new NotFoundException('Wrong users for this group');
    }

    // Handle duplicated users added to group
    if (group.users) {
      const existingUsers = new Set(group.users.map((u) => u.id));
      const duplicatedUsers = users.filter((u) => existingUsers.has(u.id));

      if (duplicatedUsers.length) {
        throw new ConflictException(
          `Users [${duplicatedUsers.map((u) => u.email).join(', ')}] already exist in the group`,
        );
      }
    }

    group.users = group.users ?? [];
    group.users.push(...users);

    return this.groupsRepository.save(group);
  }
}
