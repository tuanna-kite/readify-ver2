import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { setupSwagger } from './infrastructure/swagger.config';
import { PinoLoggerService } from './common/modules/logger/pino-logger.service';
// import { PinoLoggerInterceptor } from './common/interceptors/pino-logger.interceptor';
import { ApiDataResponseInterceptor } from './common/interceptors/api-data-response.interceptor';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { useContainer } from 'class-validator';
import { join } from 'path';
import { ConfigService } from '@nestjs/config';
import { EConfigKeys } from './configs/config-keys';
import * as express from 'express';
import * as firebase from 'firebase-admin';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  firebase.initializeApp({
    credential: firebase.credential.cert({
      projectId: configService.get<string>(`${EConfigKeys.Firebase}.projectId`),
      clientEmail: configService.get<string>(
        `${EConfigKeys.Firebase}.clientEmail`,
      ),
      privateKey: configService.get<string>(
        `${EConfigKeys.Firebase}.privateKey`,
      ),
    }),
  });

  const logger = app.get(PinoLoggerService);
  app.useLogger(logger);

  // ✅ Apply Pino Logger Interceptor globally
  // app.useGlobalInterceptors(new PinoLoggerInterceptor(logger));

  app.useGlobalInterceptors(new ApiDataResponseInterceptor());

  app.useGlobalFilters(new HttpExceptionFilter(logger));

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: false,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  app.enableCors({
    origin: ['http://localhost:3000', 'http://127.0.0.1:3000'], // Cho phép cả localhost và 127.0.0.1
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true, // Nếu dùng cookie, JWT trong header
  });


  useContainer(app.select(AppModule), { fallbackOnErrors: true });
  app.use(
    `/${configService.get<string>(`${EConfigKeys.Upload}.dir`)}`,
    express.static(
      join(
        __dirname,
        '..',
        configService.get<string>(`${EConfigKeys.Upload}.dir`) || 'uploads',
      ),
    ),
  );
  // ✅ Setup Swagger
  const port = parseInt(process.env.PORT ?? '3001', 10);
  if (process.env.NODE_ENV !== 'production') {
    setupSwagger(app, port);
  }

  await app.listen(port);
  console.log(`🚀 Server running on http://localhost:${port}`, 'Bootstrap');
}

void bootstrap();
