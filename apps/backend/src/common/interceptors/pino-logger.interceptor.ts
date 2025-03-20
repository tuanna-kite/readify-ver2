import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { PinoLoggerService } from '../modules/logger/pino-logger.service';
import { Request, Response } from 'express';

/**
 * Interceptor for logging HTTP requests and responses.
 */
@Injectable()
export class PinoLoggerInterceptor implements NestInterceptor {
  constructor(private readonly logger: PinoLoggerService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const httpContext = context.switchToHttp();
    const req: Request = httpContext.getRequest<Request>();
    const res: Response = httpContext.getResponse<Response>();
    const startTime = Date.now();

    const safeBody = req.body as Record<string, unknown>;
    const safeParams = req.params as Record<string, unknown>;
    const safeQuery = req.query as Record<string, unknown>;

    const isDev = process.env.NODE_ENV !== 'production';

    if (isDev) {
      this.logger.debug('\n\n\n=================START===================\n');
      this.logger.debug('====================================');
      this.logger.debug(`[Request] ${req.method} ${req.originalUrl}`);
      this.logger.debug('====================================');
      this.logger.debug({
        method: req.method,
        url: req.originalUrl,
        params: safeParams,
        query: safeQuery,
        body: safeBody,
      });
      this.logger.debug('\n\n');
    } else {
      this.logger.log(`[Request] ${req.method} ${req.originalUrl}`);
    }

    return next.handle().pipe(
      tap((responseBody) => {
        const duration = `${Date.now() - startTime}ms`;

        if (isDev) {
          this.logger.debug('\n');
          this.logger.debug('====================================');
          this.logger.debug(`[Response] ${req.method} ${req.originalUrl}`);
          this.logger.debug('====================================');
          this.logger.debug({
            method: req.method,
            url: req.originalUrl,
            status: res.statusCode,
            duration,
            responseBody,
          });
          this.logger.debug('\n=================END===================\n');
        } else {
          this.logger.log(
            `[Response] ${req.method} ${req.originalUrl} - ${res.statusCode} (${duration})`,
          );
        }
      }),
    );
  }
}
