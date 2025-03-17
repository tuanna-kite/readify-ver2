import { forwardRef, Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './providers/auth.service';
import { ConfigModule } from '@nestjs/config';
import JwtConfig from '../../configs/jwt.config';
import { JwtModule } from '@nestjs/jwt';
import { UsersModule } from '../users/users.module';
import { BcryptProvider } from './providers/bcrypt.provider';
import { GenerateTokensProvider } from './providers/generate-tokens.provider';
import { HashingProvider } from './providers/hashing.provider';
import { RefreshTokenProvider } from './providers/refresh-token.provider';
import { SignInProvider } from './providers/sign-in.provider';
import { SignUpProvider } from './providers/sign-up.provider';
import { APP_GUARD } from '@nestjs/core';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Group } from '../groups/group.entity';
import { Permission } from '../permissions/permission.entity';
import { EmailModule } from '../../common/modules/email/email.module';
import { EmailVerificationProvider } from './providers/email-verification.provider';

@Module({
  controllers: [AuthController],
  providers: [
    AuthService,
    {
      provide: HashingProvider,
      useClass: BcryptProvider,
    },
    SignInProvider,
    GenerateTokensProvider,
    RefreshTokenProvider,
    SignUpProvider,
    // {
    //   provide: APP_GUARD,
    //   useClass: JwtAuthGuard,
    // },
    EmailVerificationProvider,
  ],
  imports: [
    TypeOrmModule.forFeature([Group, Permission]),
    forwardRef(() => UsersModule),
    ConfigModule.forFeature(JwtConfig),
    JwtModule.registerAsync(JwtConfig.asProvider()),
    EmailModule,
  ],
  exports: [AuthService, HashingProvider],
})
export class AuthModule {}
