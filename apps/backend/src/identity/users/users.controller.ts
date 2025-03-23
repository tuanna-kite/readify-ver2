import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Get,
  Param,
  Post,
  Req,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CreateUserDto } from './dto/create-user.dto';
import { UsersService } from './providers/users.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { IRequestWithUser } from '../auth/interfaces/request-with-user.interface';
import User from './user.entity';

@ApiTags('Users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  /**
   * Create a new user.
   */
  @Post()
  @UseInterceptors(ClassSerializerInterceptor)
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
  @UseInterceptors(ClassSerializerInterceptor)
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
   * Get a user by ID.
   * @param id - UUID of the user
   */
  @Get(':id')
  @UseInterceptors(ClassSerializerInterceptor)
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
