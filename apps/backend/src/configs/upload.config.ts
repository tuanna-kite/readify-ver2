import { registerAs } from '@nestjs/config';
import { EnvironmentConfig } from './environment.types';
import { EConfigKeys } from './config-keys';

const env = process.env as EnvironmentConfig;

const uploadConfig = registerAs<{
  dir: string;
  limit: number;
}>(EConfigKeys.Upload, () => ({
  dir: env.UPLOAD_DIR || 'uploads',
  limit: parseInt(env.UPLOAD_LIMIT, 10) || 5 * 1024 * 1024, // Default to 5MB
}));

export default uploadConfig;
