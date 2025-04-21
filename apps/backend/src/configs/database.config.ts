import { registerAs } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { EnvironmentConfig } from './environment.types';
import { EConfigKeys } from './config-keys';

const env = process.env as EnvironmentConfig;

const databaseConfig = registerAs<TypeOrmModuleOptions>(
      EConfigKeys.Database,
  () => ({
    host: env.DATABASE_HOST,
    port: parseInt(env.DATABASE_PORT),
    username: env.DATABASE_USERNAME,
    password: env.DATABASE_PASSWORD,
    database: env.DATABASE_NAME,
    synchronize: env.DATABASE_SYNC == 'true',
    autoLoadEntities: env.DATABASE_AUTOLOAD == 'true',
  }),
);

export default databaseConfig;
