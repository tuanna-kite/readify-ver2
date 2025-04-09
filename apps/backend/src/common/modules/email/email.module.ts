import * as path from 'path';
import { JwtModule } from '@nestjs/jwt';
import { Global, Module } from '@nestjs/common';
import { EjsAdapter } from '@nestjs-modules/mailer/dist/adapters/ejs.adapter';
import { EmailService } from './providers/email.service';
import { MailerModule } from '@nestjs-modules/mailer';
import { BullModule } from '@nestjs/bull';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { getConfigKey } from '../../../configs/config-utils';
import MailConfig, { IMailConfig } from '../../../configs/mail.config';
import { EConfigKeys } from '../../../configs/config-keys';
import { EmailQueueService } from './queue/email-queue.service';
import { EmailProcessor } from './queue/email.processor';
import JwtConfig from '../../../configs/jwt.config';
import AppConfig from '../../../configs/app.config';
import { IRedisConfig } from '../../../configs/redis.config';

@Global()
@Module({
  imports: [
    BullModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        redis: {
          host: config.get<string>(
            getConfigKey<IRedisConfig>(EConfigKeys.Redis, 'host'),
          ),
          port: config.get<number>(
            getConfigKey<IRedisConfig>(EConfigKeys.Redis, 'port'),
          ),
          password: config.get<string>(
            getConfigKey<IRedisConfig>(EConfigKeys.Redis, 'password'),
          ),
        },
      }),
    }),
    BullModule.registerQueueAsync({
      name: 'email-queue',
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        name: 'email-queue',
        redis: {
          host: config.get<string>(
            getConfigKey<IRedisConfig>(EConfigKeys.Redis, 'host'),
          ),
          port: config.get<number>(
            getConfigKey<IRedisConfig>(EConfigKeys.Redis, 'port'),
          ),
          password: config.get<string>(
            getConfigKey<IRedisConfig>(EConfigKeys.Redis, 'password'),
          ),
        },
      }),
    }),
    ConfigModule.forFeature(MailConfig),
    MailerModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        transport: {
          host: config.get<string>(
            getConfigKey<IMailConfig>(EConfigKeys.Mail, 'mailHost'),
          ),
          secure: false,
          port: config.get<number>(
            getConfigKey<IMailConfig>(EConfigKeys.Mail, 'mailPort'),
          ),
          auth: {
            user: config.get<string>(
              getConfigKey<IMailConfig>(EConfigKeys.Mail, 'mailUsername'),
            ),
            pass: config.get<string>(
              getConfigKey<IMailConfig>(EConfigKeys.Mail, 'mailPassword'),
            ),
          },
        },
        default: {
          from: EConfigKeys.AppConfig + ' <no-reply>',
        },
        template: {
          dir: path.join(__dirname, 'templates'),
          adapter: new EjsAdapter({
            inlineCssEnabled: true,
          }),
          options: {
            strict: false,
          },
        },
      }),
    }),
    ConfigModule.forFeature(JwtConfig),
    JwtModule.registerAsync(JwtConfig.asProvider()),
    ConfigModule.forFeature(AppConfig),
  ],
  providers: [EmailService, EmailQueueService, EmailProcessor],
  exports: [EmailService, EmailQueueService],
})
export class EmailModule {}
