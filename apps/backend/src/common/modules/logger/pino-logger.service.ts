import { Inject, Injectable, LoggerService } from '@nestjs/common';
import pino, { Logger } from 'pino';
import { ConfigService } from '@nestjs/config';
import { EConfigKeys } from '../../../configs/config-keys';

/**
 * Interface for log message structure.
 */
interface LogMessage {
  context?: string;
  message?: string;
  trace?: string;
  params?: Record<string, unknown>;
  query?: Record<string, unknown>;
  body?: Record<string, unknown>;
  method?: string; // ✅ Added HTTP Method
  url?: string; // ✅ Added URL
  status?: number; // ✅ Added HTTP Status
  duration?: string; // ✅ Added Response Time
  responseBody?: unknown; // ✅ Added Response Data
  errorType?: string;
  errorDetails?: string | object;
}

/**
 * Custom Pino-based logger service for structured logging.
 */
@Injectable()
export class PinoLoggerService implements LoggerService {
  private readonly logger: Logger;

  constructor(
    @Inject(ConfigService) private readonly configService: ConfigService,
  ) {
    this.logger = pino({
      level: process.env.LOG_LEVEL || 'info',
      timestamp: pino.stdTimeFunctions.isoTime,
      transport:
        this.configService.get(`${EConfigKeys.AppConfig}.Environment`) ===
        'development'
          ? {
              target: 'pino-pretty',
              options: {
                colorize: true, // ✅ Enable colorized logs
                translateTime: 'HH:MM:ss UTC', // ✅ Format timestamps
                ignore: 'pid,hostname', // ✅ Hide unnecessary metadata
                singleLine: false, // ✅ Prettify JSON logs
              },
            }
          : undefined,
    });
  }

  /**
   * Logs general application messages.
   */
  log(message: string | LogMessage, context?: string) {
    this.logger.info(this.formatLog(message, context));
  }

  /**
   * Logs errors with stack trace.
   */
  error(message: string | LogMessage, trace?: string, context?: string) {
    this.logger.error(this.formatLog(message, context, trace));
  }

  /**
   * Logs warnings.
   */
  warn(message: string | LogMessage, context?: string) {
    this.logger.warn(this.formatLog(message, context));
  }

  /**
   * Logs debug information.
   */
  debug(message: string | LogMessage, context?: string) {
    this.logger.debug(this.formatLog(message, context));
  }

  /**
   * Logs verbose information.
   */
  verbose(message: string | LogMessage, context?: string) {
    this.logger.trace(this.formatLog(message, context));
  }

  /**
   * Formats the log message for structured logging.
   */
  private formatLog(
    message: string | LogMessage,
    context?: string,
    trace?: string,
  ): LogMessage | string {
    return typeof message === 'string'
      ? message
      : { context, ...message, trace };
  }
}
