import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { AppLoggerService } from './logger/app-logger.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const logger = app.get(AppLoggerService);

  // ✅ Use CustomLogger globally
  app.useLogger(logger);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  await app.listen(process.env.PORT ?? 3001);
  logger.log(
    `🚀 Server running on http://localhost:${process.env.PORT ?? 3001}`,
    'Bootstrap',
  );
}
void bootstrap();

/**
 * TODO: Setup Swagger and CompoDoc
 */
