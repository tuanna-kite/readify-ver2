import { registerAs } from '@nestjs/config';
import { EConfigKeys } from './config-keys';

const OAuthConfig = registerAs(EConfigKeys.OAuth, () => {
  return {
    googleClientId: process.env.GOOGLE_CLIENT_ID,
    googleClientSecret: process.env.GOOGLE_CLIENT_SECRET,
  };
});

export default OAuthConfig;
