import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Response, Request } from 'express';
import { ResponseStatus } from '../enums/response-status.enum';
import { PinoLoggerService } from '../modules/logger/pino-logger.service';

/**
 * Global exception filter to handle and log all errors.
 */
@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  constructor(private readonly logger: PinoLoggerService) {}

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'An unexpected error occurred';
    let errorType = 'InternalServerError';
    let errorDetails: string | object = {};

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      message = exception.message || 'An error occurred';
      errorType = exception.name;
      errorDetails = exception.getResponse();
    } else if (exception instanceof Error) {
      message = exception.message;
      errorType = exception.name;
      errorDetails = { message, stack: exception.stack };
    }

    const errorResponse = {
      status: ResponseStatus.Failure,
      statusCode: status,
      message,
      error: errorType,
      path: request.url,
      timestamp: new Date().toISOString(),
    };

    const isDev = process.env.NODE_ENV !== 'production';

    if (isDev) {
      this.logger.error('====================================');
      this.logger.error(`❌ ERROR: ${request.method} ${request.url}`);
      this.logger.error('====================================');
      this.logger.error({
        method: request.method,
        url: request.originalUrl,
        status,
        errorType,
        message,
        errorDetails,
      });
      this.logger.error('\n\n=================END===================\n');
    } else {
      this.logger.error(
        `❌ ERROR ${status} - ${request.method} ${request.url} - ${message}`,
      );
    }

    response.status(status).json(errorResponse);
  }
}
