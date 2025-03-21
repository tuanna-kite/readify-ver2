import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';
import { CreateGroupDto } from './dto/create-group.dto';
import { Group } from './group.entity';
import { GroupsService } from './providers/groups.service';
import { AddUsersToGroupDto } from './dto/add-users-to-group.dto';

@ApiTags('Groups')
@Controller('groups')
export class GroupsController {
  constructor(private readonly groupsService: GroupsService) {}

  /**
   * Create a new user group
   */
  @Post()
  @ApiOperation({ summary: 'Create a new group' })
  @ApiBody({ type: CreateGroupDto })
  @ApiResponse({
    status: 201,
    description: 'Group created successfully',
    schema: {
      example: {
        id: 'uuid',
        name: 'Marketing',
        slug: 'marketing',
        users: [],
      },
    },
  })
  @ApiResponse({ status: 409, description: 'Group already exists' })
  createOne(@Body() createGroupDto: CreateGroupDto): Promise<Group> {
    return this.groupsService.createOne(createGroupDto);
  }

  /**
   * Retrieve all groups
   */
  @Get()
  @ApiOperation({ summary: 'Get all groups' })
  @ApiResponse({
    status: 200,
    description: 'List of all groups',
    schema: {
      example: [
        {
          id: 'uuid',
          name: 'Marketing',
          slug: 'marketing',
          users: [],
        },
        {
          id: 'uuid',
          name: 'Sales',
          slug: 'sales',
          users: [],
        },
      ],
    },
  })
  findAll(): Promise<Group[]> {
    return this.groupsService.findAll();
  }

  /**
   * Retrieve a group by its slug
   */
  @Get(':slug')
  @ApiOperation({ summary: 'Get a group by slug' })
  @ApiParam({ name: 'slug', type: 'string', description: 'Group slug' })
  @ApiResponse({
    status: 200,
    description: 'Group found',
    schema: {
      example: {
        id: 'uuid',
        name: 'Marketing',
        slug: 'marketing',
        users: [],
      },
    },
  })
  @ApiResponse({ status: 404, description: 'Group not found' })
  findOne(@Param('slug') slug: string): Promise<Group> {
    return this.groupsService.findOne(slug);
  }

  /**
   * Add users to a group
   */
  @Post(':slug/users')
  @ApiOperation({ summary: 'Add users to group' })
  @ApiParam({ name: 'slug', type: 'string', description: 'Group slug' })
  @ApiBody({ type: AddUsersToGroupDto })
  @ApiResponse({
    status: 200,
    description: 'Users added to group successfully',
    schema: {
      example: {
        id: 'uuid',
        name: 'Marketing',
        slug: 'marketing',
        users: [
          {
            id: 'uuid',
            firstName: 'John',
            lastName: 'Doe',
            email: 'john@example.com',
          },
        ],
      },
    },
  })
  @ApiResponse({ status: 404, description: 'Group or users not found' })
  @ApiResponse({ status: 409, description: 'User already exists in group' })
  addUsersToGroup(
    @Param('slug') slug: string,
    @Body() addUsersToGroupDto: AddUsersToGroupDto,
  ): Promise<Group> {
    return this.groupsService.addUsersToGroup(slug, addUsersToGroupDto);
  }
}
