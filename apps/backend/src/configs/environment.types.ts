export type EnvironmentConfig = NodeJS.ProcessEnv & {
  // App Config
  API_VERSION: string;
  NODE_ENV: string;

  // Database Config
  DATABASE_HOST: string;
  DATABASE_PORT: string;
  DATABASE_USERNAME: string;
  DATABASE_PASSWORD: string;
  DATABASE_NAME: string;
  DATABASE_SYNC: string;
  DATABASE_AUTOLOAD: string;

  //   JWT Config
  JWT_SECRET: string;
  JWT_TOKEN_AUDIENCE: string;
  JWT_TOKEN_ISSUER: string;
  JWT_ACCESS_TOKEN_TTL: string;
  JWT_REFRESH_TOKEN_TTL: string;

  // Google Config
  GOOGLE_CLIENT_ID: string;
  GOOGLE_CLIENT_SECRET: string;

  // AWS S3 Config
  AWS_S3_BUCKET_NAME: string;
  AWS_S3_REGION: string;
  AWS_CLOUDFRONT_URL: string;
  AWS_S3_ACCESS_KEY: string;
  AWS_S3_SECRET_KEY: string;

  // Email Config
  EMAIL_HOST: string;
  EMAIL_PORT: string;
  EMAIL_USERNAME: string;
  EMAIL_PASSWORD: string;

  // Redis Config
  REDIS_HOST: string;
  REDIS_PORT: string;
  REDIS_PASSWORD?: string;

  // HTTP Config
  HTTP_TIMEOUT: string;
  HTTP_MAX_REDIRECTS: string;

  // Upload Config
  UPLOAD_DIR: string;
  UPLOAD_LIMIT: string;

  // Momo Config
  MOMO_API_URL: string;
  MOMO_IPN_URL: string;
  MOMO_REDIRECT_URL: string;
  MOMO_PARTNER_CODE: string;
  MOMO_ACCESS_KEY: string;
  MOMO_SECRET_KEY: string;
  MOMO_EXPIRE_TIME: number;

  // Firebase Config
  FIREBASE_PROJECT_ID: string;
  FIREBASE_CLIENT_EMAIL: string;
  FIREBASE_PRIVATE_KEY: string;

};
