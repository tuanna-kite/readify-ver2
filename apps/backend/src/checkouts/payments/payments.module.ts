import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { HttpModule } from '@nestjs/axios';
import { EConfigKeys } from '../../configs/config-keys';

@Module({
  imports: [HttpModule.registerAsync({
    imports: [ConfigModule],
    inject: [ConfigService],
    useFactory: (configService: ConfigService) => ({
      timeout: configService.get(`${EConfigKeys.Http}.timeout`),
      maxRedirects: configService.get(`${EConfigKeys.Http}.maxRedirects`),
    }),
  })],
})
export class PaymentsModule {}
