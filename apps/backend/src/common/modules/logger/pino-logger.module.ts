// src/common/modules/logger/logger.module.ts
import { Global, Module } from '@nestjs/common';
import { PinoLoggerService } from './pino-logger.service';

@Global() // 👈 Makes this module available globally
@Module({
  providers: [PinoLoggerService],
  exports: [PinoLoggerService], // 👈 Export so other modules can use it
})
export class LoggerModule {}
