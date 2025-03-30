import {
  IsOptional,
  IsEnum,
  IsString,
  IsDate,
  IsBoolean,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { EPromotionStatus } from '../enums/promotion-status.enum';
import { EPromotionType } from '../enums/promotion-type.enum';
import { BaseEntityFilterDto } from '../../common/dto/base-filter-entity.dto';

export class FilterPromotionDto extends BaseEntityFilterDto {
  @ApiProperty({ required: false, description: 'Filter by promotion code' })
  @IsString()
  @IsOptional()
  code?: string;

  @ApiProperty({
    required: false,
    enum: EPromotionStatus,
    description: 'Filter by promotion status',
  })
  @IsEnum(EPromotionStatus)
  @IsOptional()
  status?: EPromotionStatus;

  @ApiProperty({
    required: false,
    enum: EPromotionType,
    description: 'Filter by promotion type',
  })
  @IsEnum(EPromotionType)
  @IsOptional()
  type?: EPromotionType;

  @ApiProperty({
    required: false,
    description: 'Filter by active promotions only',
  })
  @IsBoolean()
  @IsOptional()
  @Transform(({ value }) => value === 'true')
  isActive?: boolean;

  @ApiProperty({
    required: false,
    description: 'Filter by combinable promotions only',
  })
  @IsBoolean()
  @IsOptional()
  @Transform(({ value }) => value === 'true')
  isCombinable?: boolean;

  @ApiProperty({ required: false, description: 'Filter by product ID' })
  @IsString()
  @IsOptional()
  productId?: string;

  @ApiProperty({ required: false, description: 'Filter by category ID' })
  @IsString()
  @IsOptional()
  categoryId?: string;

  @ApiProperty({ required: false, description: 'Filter by valid on date' })
  @IsDate()
  @IsOptional()
  @Type(() => Date)
  validOnDate?: Date;
}
