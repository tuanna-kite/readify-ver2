import { IsEnum, IsOptional, IsString } from 'class-validator';
import { ESortOrder } from '../enums/sort-order.enum';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class BaseEntityFilterDto {
  @ApiPropertyOptional({ description: 'Search term to filter by' })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({ description: 'Field to sort by' })
  @IsOptional()
  @IsString()
  sortBy?: string;

  @ApiPropertyOptional({ enum: ESortOrder, description: 'Sort direction' })
  @IsOptional()
  @IsEnum(ESortOrder)
  sortOrder?: ESortOrder;
}
