import { Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';

@Controller('discounts')
export class DiscountsController {
  // Create discount
  @Post()
  createDiscount() {}

  // Get discounts list
  @Get()
  getDiscounts() {}

  // View discount
  @Get(':code')
  getDiscount(@Param('code') code: string) {}

  // Update discount
  @Patch(':code')
  updateDiscount(@Param('code') code: string) {}

  // Remove discount
  @Delete(':code')
  deleteDiscount(@Param('code') code: string) {}

  // Add targets
  @Post(':code/targets')
  assignTargets(@Param('code') code: string) {}

  // Check if user/order qualifies
  @Get(':code/targets/validate')
  validateTarget(@Param('code') code: string) {}
}
