import { registerAs } from '@nestjs/config';
import { EConfigKeys } from './config-keys';

const AppConfig = registerAs(EConfigKeys.AppConfig, () => ({
  Environment: process.env.NODE_ENV ?? 'production',
  ApiVersion: process.env.API_VERSION ?? '1.0.0',
  FrontendUrl: process.env.FRONTEND_URL,

  AwsBucketName: process.env.AWS_S3_BUCKET_NAME,
  AwsRegion: process.env.AWS_S3_REGION,
  AwsCloudFrontUrl: process.env.AWS_CLOUDFRONT_URL,
  AwsAccessKey: process.env.AWS_S3_ACCESS_KEY,
  AwsSecretKey: process.env.AWS_S3_SECRET_KEY,
}));

export default AppConfig;
