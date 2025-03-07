import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CreateGroupDto } from './dto/create-group.dto';
import { Group } from './group.entity';
import { GroupsService } from './providers/groups.service';
import { AddUsersToGroupDto } from './dto/add-users-to-group.dto';

@Controller('groups')
export class GroupsController {
  constructor(private readonly groupsService: GroupsService) {}

  @Post()
  createOne(@Body() createGroupDto: CreateGroupDto): Promise<Group> {
    return this.groupsService.createOne(createGroupDto);
  }

  @Get()
  findAll(): Promise<Group[]> {
    return this.groupsService.findAll();
  }

  @Get(':slug')
  findOne(@Param('slug') slug: string): Promise<Group> {
    return this.groupsService.findOne(slug);
  }

  @Post(':slug/users')
  addUsersToGroup(
    @Param('slug') slug: string,
    @Body() addUsersToGroupDto: AddUsersToGroupDto,
  ): Promise<Group> {
    return this.groupsService.addUsersToGroup(slug, addUsersToGroupDto);
  }
}
