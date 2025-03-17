import { Controller } from '@nestjs/common';
import { SalesEventsService } from './sales-events.service';

@Controller('sales-events')
export class SalesEventsController {
  constructor(private readonly salesEventsService: SalesEventsService) {}
}
