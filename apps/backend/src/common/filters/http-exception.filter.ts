import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';
import { ResponseStatus } from '../enums/response-status.enum';

@Catch(HttpException) // ✅ Catches all HTTP Exceptions
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const status = exception.getStatus
      ? exception.getStatus()
      : HttpStatus.INTERNAL_SERVER_ERROR;

    const errorResponse = {
      status: ResponseStatus.Failure,
      statusCode: status,
      message: exception.message || 'An error occurred',
      error: exception.name,
    };

    response.status(status).json(errorResponse);
  }
}
