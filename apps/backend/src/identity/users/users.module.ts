import { forwardRef, Module } from '@nestjs/common';
import { UsersService } from './providers/users.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import User from './user.entity';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { UsersController } from './users.controller';
import { AdminUsersController } from './controllers/admin-users.controller';
import JwtConfig from '../../configs/jwt.config';
import { AuthModule } from '../auth/auth.module';
import * as fs from 'fs';
import { MulterModule } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { EConfigKeys } from '../../configs/config-keys';
import { generateUniqueFilename } from '../../common/utils/generate-unique-filename.util';

@Module({
  providers: [UsersService],
  exports: [UsersService],
  imports: [
    forwardRef(() => AuthModule),
    TypeOrmModule.forFeature([User]),
    ConfigModule.forFeature(JwtConfig),
    JwtModule.registerAsync(JwtConfig.asProvider()),
    MulterModule.registerAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        limits: {
          fileSize: configService.get<number>(`${EConfigKeys.Upload}.limit`),
        },
        storage: diskStorage({
          destination: (req, file, cb) => {
            const directory = `./${configService.get<string>(`${EConfigKeys.Upload}.dir`)}/avatars`;
            if (!fs.existsSync(directory)) {
              fs.mkdirSync(directory, { recursive: true });
            }
            cb(null, directory);
          },
          filename: (req, file, cb) => {
            cb(null, generateUniqueFilename(file.originalname));
          },
        }),
      }),
    }),
  ],
  controllers: [UsersController, AdminUsersController],
})
export class UsersModule {}
