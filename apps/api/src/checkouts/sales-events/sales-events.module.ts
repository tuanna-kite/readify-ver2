import { Module } from '@nestjs/common';
import { SalesEventsService } from './sales-events.service';
import { SalesEventsController } from './sales-events.controller';

@Module({
  controllers: [SalesEventsController],
  providers: [SalesEventsService],
})
export class SalesEventsModule {}
