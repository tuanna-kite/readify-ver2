import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { Response } from 'express';
import { ResponseStatus } from '../enums/response-status.enum';

@Injectable()
export class ApiDataResponseInterceptor<T> implements NestInterceptor<T, any> {
  intercept(context: ExecutionContext, next: CallHandler<T>): Observable<any> {
    const response: Response = context.switchToHttp().getResponse();

    return next.handle().pipe(
      map((data) => ({
        status: ResponseStatus.Success,
        message: response.statusMessage || 'Request successful',
        data: data ?? null, // ✅ Ensures `null` is returned if no data
      })),
    );
  }
}
