import { Module } from '@nestjs/common';
import { VerificationsService } from './providers/verifications.service';
import { VerificationsController } from './verifications.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VerificationCode } from './verification-code.entity';
import { EmailModule } from '../../common/modules/email/email.module';
import { UsersModule } from '../users/users.module';

@Module({
  controllers: [VerificationsController],
  providers: [VerificationsService],
  exports: [VerificationsService],
  imports: [
    TypeOrmModule.forFeature([VerificationCode]),
    EmailModule,
    UsersModule,
  ],
})
export class VerificationsModule {}
