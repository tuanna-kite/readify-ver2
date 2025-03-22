import { Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';

@Controller('promotions')
export class PromotionsController {
  // Create new base promotion
  @Post()
  createPromotion() {}

  // List all promotions
  @Get()
  getPromotions() {}

  // View promotion details
  @Get(':code')
  getPromotion(@Param('code') code: string) {}

  // Update promotion
  @Patch(':code')
  updatePromotion(@Param('code') code: string) {}

  // Delete promotion
  @Delete(':code')
  deletePromotion(@Param('code') code: string) {}

  // Assign targets (users/products/bundles/series)
  @Post(':code/targets')
  assignPromotion(@Param('code') code: string) {}

  // Get promotion targets
  @Get(':code/targets')
  getTargets(@Param('code') code: string) {}

  @Get(':code/targets/:targetId')
  deleteTarget(
    @Param('code') code: string,
    @Param('targetId') targetId: string,
  ) {}

  // Admin view usage logs
  @Get('usages')
  getUsage(@Param('code') code: string) {}
}
