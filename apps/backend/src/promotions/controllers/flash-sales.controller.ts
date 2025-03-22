import { Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';

@Controller('flash-sales')
export class FlashSalesController {
  // Create a flash sale
  @Post()
  createFlashSale() {}

  // List active/past flash sales
  @Get()
  getFlashSales() {}

  // Flash sale detail
  @Get(':code')
  getFlashSale(@Param('code') code: string) {}

  // Update flash sale
  @Patch(':code')
  updateFlashSale(@Param('code') code: string) {}

  // Remove flash sale
  @Delete(':code')
  deleteFlashSale(@Param('code') code: string) {}

  // Assign products to flash sale
  @Post(':code/targets')
  assignTargets(@Param('code') code: string) {}

  // Get all applied products
  @Get(':code/products')
  getProducts(@Param('code') code: string) {}
}
