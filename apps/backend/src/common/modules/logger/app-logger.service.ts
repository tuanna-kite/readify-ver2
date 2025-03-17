import { ConsoleLogger, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AppLoggerService extends ConsoleLogger {
  constructor(private readonly configService: ConfigService) {
    super();
  }

  log(message: string, context?: string) {
    const appName = this.configService.get<string>('APP_NAME') || 'NestApp';
    super.log(`[${appName}] ${message}`, context);
  }

  error(message: string, trace?: string, context?: string) {
    const appName = this.configService.get<string>('APP_NAME') || 'NestApp';
    super.error(`[${appName}] ${message}`, trace, context);
  }

  warn(message: string, context?: string) {
    const appName = this.configService.get<string>('APP_NAME') || 'NestApp';
    super.warn(`[${appName}] ${message}`, context);
  }

  debug(message: string, context?: string) {
    const appName = this.configService.get<string>('APP_NAME') || 'NestApp';
    super.debug(`[${appName}] ${message}`, context);
  }

  verbose(message: string, context?: string) {
    const appName = this.configService.get<string>('APP_NAME') || 'NestApp';
    super.verbose(`[${appName}] ${message}`, context);
  }
}
