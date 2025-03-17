import { Body, Controller, Post } from '@nestjs/common';
import { BundlesService } from './providers/bundles.service';
import { CreateBundleDto } from './dto/create-bundle.dto';

@Controller('bundles')
export class BundlesController {
  constructor(private readonly bundlesService: BundlesService) {}

  @Post()
  create(@Body() createBundleDto: CreateBundleDto) {
    return this.bundlesService.create(createBundleDto);
  }
}
