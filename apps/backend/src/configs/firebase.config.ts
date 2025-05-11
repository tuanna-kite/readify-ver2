import { registerAs } from '@nestjs/config';
import { EnvironmentConfig } from './environment.types';
import { EConfigKeys } from './config-keys';

const env = process.env as EnvironmentConfig;

const firebaseConfig = registerAs<{
  projectId: string;
  clientEmail: string;
  privateKey: string;
}>(EConfigKeys.Firebase, () => ({
  projectId: env.FIREBASE_PROJECT_ID,
  clientEmail: env.FIREBASE_CLIENT_EMAIL,
  privateKey: env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
}));

export default firebaseConfig;
