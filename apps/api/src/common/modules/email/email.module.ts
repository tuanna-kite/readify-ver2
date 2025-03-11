import { Global, Module } from '@nestjs/common';
import { EjsAdapter } from '@nestjs-modules/mailer/dist/adapters/ejs.adapter';
import { EmailService } from './providers/email.service';
import { MailerModule } from '@nestjs-modules/mailer';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { getConfigKey } from '../../../configs/config-utils';
import MailConfig, { IMailConfig } from '../../../configs/mail.config';
import { EConfigKeys } from '../../../configs/config-keys';
import * as path from 'path';
import { BullModule } from '@nestjs/bull';
import { EmailQueueService } from './queue/email-queue.service';
import { EmailProcessor } from './queue/email.processor';
import JwtConfig from '../../../configs/jwt.config';
import { JwtModule } from '@nestjs/jwt';
import AppConfig from '../../../configs/app.config';

@Global()
@Module({
  imports: [
    BullModule.registerQueue({ name: 'email-queue' }),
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
