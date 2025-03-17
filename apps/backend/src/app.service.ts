import { Inject, Injectable } from '@nestjs/common';
import { ConfigType } from '@nestjs/config';
import AppConfig from './configs/app.config';

@Injectable()
export class AppService {
  constructor(
    @Inject(AppConfig.KEY)
    private readonly configService: ConfigType<typeof AppConfig>,
  ) {}
  getHello(): string {
    return this.configService.AwsBucketName ?? 'AwsBucketName';
  }
}
