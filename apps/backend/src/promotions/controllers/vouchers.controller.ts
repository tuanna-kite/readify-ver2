import { Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';

@Controller('vouchers')
export class VouchersController {
  @Post()
  createVouchers() {}

  @Get()
  getVouchers() {}

  @Get(':code')
  getVoucher(@Param('code') code: string) {}

  @Get('my')
  getMyVouchers() {}

  @Post(':code/apply')
  applyVoucher(@Param('code') code: string) {}

  @Patch(':code')
  updateVoucher(@Param('code') code: string) {}

  @Delete(':code')
  deleteVoucher(@Param('code') code: string) {}
}
