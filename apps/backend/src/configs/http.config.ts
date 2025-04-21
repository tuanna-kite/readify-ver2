import { EnvironmentConfig } from './environment.types';
import { registerAs } from '@nestjs/config';
import { HttpModuleOptions } from '@nestjs/axios';
import { EConfigKeys } from './config-keys';

const env = process.env as EnvironmentConfig;

const httpConfig = registerAs<HttpModuleOptions>(EConfigKeys.Http, () => ({
  timeout: parseInt(env.HTTP_TIMEOUT || '5000'),
  maxRedirects: parseInt(env.HTTP_MAX_REDIRECTS || '5'),
}));

export default httpConfig;