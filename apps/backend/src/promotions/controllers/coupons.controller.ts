import { Controller, Delete, Get, Param, Post } from '@nestjs/common';

@Controller('coupons')
export class CouponsController {
  @Post()
  createCoupon() {}

  @Get()
  getCoupons() {}

  @Get(':code')
  getCoupon(@Param('code') code: string) {}

  @Post(':code/apply')
  applyCoupon(@Param('code') code: string) {}

  @Delete(':code')
  deleteCoupon(@Param('id') id: string) {}

  @Get('usages')
  getUsages() {}
}
