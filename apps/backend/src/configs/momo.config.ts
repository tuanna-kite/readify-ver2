import { EnvironmentConfig } from './environment.types';
import { registerAs } from '@nestjs/config';
import { EConfigKeys } from './config-keys';

const env = process.env as EnvironmentConfig;

const momoConfig = registerAs<Record<string, any>>(EConfigKeys.Momo, () => ({
  partnerCode: env.MOMO_PARTNER_CODE,
  ipnUrl: env.MOMO_IPN_URL,
  redirectUrl: env.MOMO_REDIRECT_URL,
  accessKey: env.MOMO_ACCESS_KEY,
  secretKey: env.MOMO_SECRET_KEY,
  apiUrl: env.MOMO_API_URL,
  expireTime: env.MOMO_EXPIRE_TIME,
}));

export default momoConfig;
