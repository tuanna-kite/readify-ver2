import { registerAs } from '@nestjs/config';
import { EnvironmentConfig } from './environment.types';
import { EConfigKeys } from './config-keys';

export interface IRedisConfig {
  host: string;
  port: number;
  password?: string;
}

const env = process.env as EnvironmentConfig;

const redisConfig = registerAs<IRedisConfig>(EConfigKeys.Redis, () => ({
  host: env.REDIS_HOST || 'localhost',
  port: parseInt(env.REDIS_PORT || '6379', 10),
  password: env.REDIS_PASSWORD,
}));

export default redisConfig;
