import {
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { PromotionsService } from '../services/promotions.service';
import { JwtAuthGuard } from '../../identity/auth/guards/jwt-auth.guard';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
} from '@nestjs/swagger';
import { CreatePromotionDto } from '../dto/create-promotion.dto';
import { FilterPromotionDto } from '../dto/filter-promotion.dto';
import { UpdatePromotionDto } from '../dto/update-promotion.dto';
import { ApplyPromotionDto } from '../dto/apply-promotion.dto';

@Controller('promotions')
export class PromotionsController {
  constructor(private readonly promotionsService: PromotionsService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new promotion' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'The promotion has been successfully created.',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Invalid input data.',
  })
  @ApiResponse({
    status: HttpStatus.CONFLICT,
    description: 'Promotion with this code already exists.',
  })
  create(@Body() createPromotionDto: CreatePromotionDto) {
    return this.promotionsService.createOne(createPromotionDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all promotions with optional filtering' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Returns a list of promotions.',
  })
  findAll(@Query() filterDto: FilterPromotionDto) {
    return this.promotionsService.findAll(filterDto);
  }

  @Get('paginate')
  @ApiOperation({ summary: 'Get paginated promotions' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Returns paginated list of promotions.',
  })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  paginate(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
    @Query() filterDto: FilterPromotionDto,
  ) {
    return this.promotionsService.paginate({ page, limit }, filterDto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a promotion by ID' })
  @ApiParam({ name: 'id', type: String })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Returns the promotion with the specified ID.',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Promotion not found.',
  })
  findOne(@Param('id') id: string) {
    return this.promotionsService.findById(id);
  }

  @Get('code/:code')
  @ApiOperation({ summary: 'Get a promotion by code' })
  @ApiParam({ name: 'code', type: String })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Returns the promotion with the specified code.',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Promotion not found.',
  })
  findByCode(@Param('code') code: string) {
    return this.promotionsService.findByCode(code);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update a promotion' })
  @ApiParam({ name: 'id', type: String })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The promotion has been successfully updated.',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Promotion not found.',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Invalid input data.',
  })
  update(
    @Param('id') id: string,
    @Body() updatePromotionDto: UpdatePromotionDto,
  ) {
    return this.promotionsService.updateOne(id, updatePromotionDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete a promotion' })
  @ApiParam({ name: 'id', type: String })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The promotion has been successfully deleted.',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Promotion not found.',
  })
  remove(@Param('id') id: string) {
    return this.promotionsService.remove(id);
  }

  @Post('apply')
  @ApiOperation({ summary: 'Apply a promotion code to a cart' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Returns the discount amount and discounted total.',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Promotion not found.',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Invalid promotion or cart.',
  })
  applyPromotion(@Body() applyPromotionDto: ApplyPromotionDto) {
    return this.promotionsService.applyPromotion(applyPromotionDto);
  }

  @Get(':id/usage')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get usage logs for a promotion' })
  @ApiParam({ name: 'id', type: String })
  @ApiQuery({ name: 'startDate', required: false, type: Date })
  @ApiQuery({ name: 'endDate', required: false, type: Date })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Returns usage logs for the promotion.',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Promotion not found.',
  })
  getUsageLogs(
    @Param('id') id: string,
    @Query('startDate') startDate?: Date,
    @Query('endDate') endDate?: Date,
  ) {
    return this.promotionsService.getUsageLogs(id, startDate, endDate);
  }

  @Get('product/:productId')
  @ApiOperation({ summary: 'Get active promotions for a product' })
  @ApiQuery({ name: 'productIds', type: String,  isArray: true })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Returns active promotions for the product.',
  })
  getPromotionsForProduct(@Query('productIds') productIds: string[]) {
    return this.promotionsService.getActivePromotionsForProduct(productIds);
  }

  @Get('global')
  @ApiOperation({ summary: 'Get global promotions' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Returns active global promotions.',
  })
  getGlobalPromotions() {
    return this.promotionsService.getGlobalPromotions();
  }
}
