import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Req,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import * as fs from 'fs';
import { CreateUserDto } from './dto/create-user.dto';
import { UsersService } from './providers/users.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { IRequestWithUser } from '../auth/interfaces/request-with-user.interface';
import { ChangePasswordUserDto } from './dto/change-password-user.dto';
import { UpdateAvatarUserDto, UpdateUserDto } from './dto/update-user.dto';
import { FileInterceptor } from '@nestjs/platform-express';

@ApiTags('Users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  /**
   * Create a new user.
   */
  @Post()
  @ApiOperation({ summary: 'Create new user' })
  @ApiBody({ type: CreateUserDto })
  @ApiResponse({
    status: 201,
    description: 'User created successfully',
    schema: {
      example: {
        status: 'success',
        message: 'User created successfully',
        data: {
          id: 'uuid',
          firstName: 'John',
          lastName: 'Doe',
          email: 'john@example.com',
        },
      },
    },
  })
  @ApiResponse({ status: 409, description: 'Email already exists' })
  public createUser(@Body() createUserDto: CreateUserDto) {
    return this.usersService.createUser(createUserDto);
  }

  /**
   * Get the profile of the currently authenticated user.
   */
  @Get('me')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Get current user profile' })
  @ApiBearerAuth()
  @ApiResponse({
    status: 200,
    description: 'Returns the current authenticated user',
    schema: {
      example: {
        id: 'uuid',
        email: 'john@example.com',
        firstName: 'John',
        lastName: 'Doe',
        role: 'user',
      },
    },
  })
  public getMyProfile(@Req() req: IRequestWithUser) {
    return req.user;
  }

  /**
   * Change the password of the currently authenticated user.
   * @param req - Request object containing the user
   * @param body - Body containing the current and new password
   */
  @Post('change-password')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Change password' })
  @ApiBearerAuth()
  public async changePassword(
    @Req() req: IRequestWithUser,
    @Body() body: ChangePasswordUserDto,
  ) {
    const user = req.user;
    return this.usersService.changePassword(
      user.id,
      body.currentPassword,
      body.newPassword,
    );
  }

  /**
   * Update user information for the currently authenticated user.
   */
  @Patch('me')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Update current user profile' })
  @ApiBearerAuth()
  public async updateProfile(
    @Req() req: IRequestWithUser,
    @Body() updateUserDto: UpdateUserDto,
  ) {
    const user = req.user;
    return this.usersService.updateUser(user.id, updateUserDto);
  }

  /**
   * Delete the avatar of the currently authenticated user.
   */
  @Delete('me/avatar')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Delete current user avatar' })
  @ApiBearerAuth()
  public async deleteAvatar(@Req() req: IRequestWithUser) {
    const user = req.user;
    const updateUser = await this.usersService.updateUser(user.id, {
      avatar: null,
    });
    if (user.avatar) {
      try {
        fs.unlinkSync(user.avatar);
      } catch (error) {
        console.error('Error deleting avatar file:', error);
      }
    }
    return updateUser;
  }

  /**
   * Update avatar of the currently authenticated user.
   */
  @Patch('me/avatar')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Update current user avatar' })
  @ApiBearerAuth()
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(FileInterceptor('file'))
  public async updateAvatar(
    @Req() req: IRequestWithUser,
    @Body() updateAvatarUserDto: UpdateAvatarUserDto,
    @UploadedFile() file: Express.Multer.File,
  ) {
    const user = req.user;
    return this.usersService.updateUser(user.id, {
      avatar: file.path,
    });
  }

  /**
   * Get a user by ID.
   * @param id - UUID of the user
   */
  @Get(':id')
  @ApiOperation({ summary: 'Get user by ID' })
  @ApiParam({ name: 'id', type: 'string', description: 'User UUID' })
  @ApiResponse({
    status: 200,
    description: 'Returns the user',
    schema: {
      example: {
        id: 'uuid',
        email: 'john@example.com',
        firstName: 'John',
        lastName: 'Doe',
      },
    },
  })
  @ApiResponse({ status: 404, description: 'User not found' })
  public getUserById(@Param('id') id: string) {
    return this.usersService.findOneById(id);
  }
}
