import { registerAs } from '@nestjs/config';
import { EConfigKeys } from './config-keys';

export interface IMailConfig {
  mailHost: string;
  mailPort: string;
  mailUsername: string;
  mailPassword: string;
}

const MailConfig = registerAs(EConfigKeys.Mail, () => {
  return {
    mailHost: process.env.MAIL_HOST,
    mailPort: parseInt(process.env.MAIL_PORT!, 10),
    mailUsername: process.env.MAIL_USERNAME,
    mailPassword: process.env.MAIL_PASSWORD,
  };
});

export default MailConfig;
