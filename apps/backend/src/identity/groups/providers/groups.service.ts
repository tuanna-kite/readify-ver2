import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Group } from '../group.entity';
import { CreateGroupDto } from '../dto/create-group.dto';
import { AddUsersToGroupDto } from '../dto/add-users-to-group.dto';
import { PermissionsService } from '../../permissions/providers/permissions.service';
import { Permission } from '../../permissions/permission.entity';
import { UsersService } from '../../users/providers/users.service';

@Injectable()
export class GroupsService {
  constructor(
    @InjectRepository(Group)
    private readonly groupsRepository: Repository<Group>,
    private readonly permissionsService: PermissionsService,
    private readonly usersService: UsersService,
  ) {}

  /**
   * Creates a new group with optional permissions.
   * Validates the uniqueness of the group slug and ensures all permissions exist.
   *
   * @param createGroupDto - DTO containing group name, slug, and permissions.
   * @returns {Promise<Group>} The newly created group.
   * @throws ConflictException if the slug already exists.
   * @throws NotFoundException if any provided permission does not exist.
   */
  async createOne(createGroupDto: CreateGroupDto): Promise<Group> {
    const existing = await this.groupsRepository.findOneBy({
      slug: createGroupDto.slug,
    });

    if (existing) {
      throw new ConflictException('Group slug already exists');
    }

    let permissions: Permission[] = [];
    const groupPermissions = createGroupDto.permissions;

    if (groupPermissions?.length) {
      permissions =
        await this.permissionsService.findManyBySlugs(groupPermissions);
      if (permissions.length !== groupPermissions.length) {
        throw new NotFoundException('Wrong permissions for this group');
      }
    }

    const newGroup = this.groupsRepository.create({
      name: createGroupDto.name,
      slug: createGroupDto.slug,
      permissions,
    });

    return this.groupsRepository.save(newGroup);
  }

  /**
   * Retrieves all groups in the system.
   *
   * @returns {Promise<Group[]>} An array of group entities.
   */
  async findAll(): Promise<Group[]> {
    return this.groupsRepository.find();
  }

  /**
   * Retrieves a group by its unique slug.
   *
   * @param slug - The slug of the group.
   * @returns {Promise<Group>} The group entity.
   * @throws NotFoundException if the group is not found.
   */
  async findOne(slug: string): Promise<Group> {
    const group = await this.groupsRepository.findOneBy({ slug });

    if (!group) {
      throw new NotFoundException('Group not found');
    }

    return group;
  }

  /**
   * Adds a list of users to the specified group by slug.
   * Validates all user IDs and ensures users are not already in the group.
   *
   * @param slug - The group slug.
   * @param addUserToGroupDto - DTO containing user IDs to add.
   * @returns {Promise<Group>} The updated group with new users added.
   * @throws NotFoundException if the group or any user is not found.
   * @throws ConflictException if any user already exists in the group.
   */
  async addUsersToGroup(
    slug: string,
    addUserToGroupDto: AddUsersToGroupDto,
  ): Promise<Group> {
    const group = await this.groupsRepository.findOne({
      where: { slug },
      relations: ['users'],
    });

    if (!group) {
      throw new NotFoundException('Group not found');
    }

    const users = await this.usersService.findManyByIds(
      addUserToGroupDto.users,
    );
    if (users.length !== addUserToGroupDto.users.length) {
      throw new NotFoundException('Wrong users for this group');
    }

    group.users = group.users ?? [];

    const existingUserIds = new Set(group.users.map((u) => u.id));
    const duplicates = users.filter((u) => existingUserIds.has(u.id));

    if (duplicates.length) {
      throw new ConflictException(
        `Users [${duplicates.map((u) => u.email).join(', ')}] already exist in the group`,
      );
    }

    group.users.push(...users);
    return this.groupsRepository.save(group);
  }
}
