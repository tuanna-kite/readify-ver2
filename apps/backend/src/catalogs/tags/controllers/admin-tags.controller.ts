import { Body, Controller, Delete, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../../identity/auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../../identity/auth/guards/roles.guard';
import { Roles } from '../../../identity/auth/decorators/roles.decorator';
import { ERole } from '../../../identity/auth/enums/role.enum';
import { TagsService } from '../providers/tags.service';
import { Tag } from '../tag.entity';
import { CreateTagDto } from '../dto/create-tag.dto';

@ApiTags('Admin Tags')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(ERole.ADMIN)
@Controller('admin/tags')
export class AdminTagsController {
  constructor(private readonly tagsService: TagsService) {}

  @Post()
  @ApiOperation({ summary: 'Admin - Create tag' })
  @ApiBody({ type: CreateTagDto })
  @ApiResponse({ status: 201, description: 'Created', type: Tag })
  async create(@Body() dto: CreateTagDto): Promise<Tag> {
    return this.tagsService.createOne(dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Admin - Update tag' })
  @ApiParam({ name: 'id', description: 'Tag ID' })
  @ApiBody({ type: CreateTagDto })
  @ApiResponse({ status: 200, description: 'Updated', type: Tag })
  async update(@Param('id') id: string, @Body() dto: Partial<CreateTagDto>): Promise<Tag> {
    return this.tagsService.updateOne(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Admin - Delete tag' })
  @ApiParam({ name: 'id', description: 'Tag ID' })
  @ApiResponse({ status: 200, description: 'Deleted' })
  async remove(@Param('id') id: string): Promise<boolean> {
    return this.tagsService.deleteOne(id);
  }
}


