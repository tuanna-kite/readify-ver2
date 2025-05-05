import {
  IsString,
  IsOptional,
  IsEnum,
  IsNumber,
  IsBoolean,
  IsDate,
  IsArray,
  ValidateNested,
  IsUUID,
  Min,
  Max,
  MinLength,
  MaxLength,
} from 'class-validator';
import { Type } from 'class-transformer';
import { CreatePromotionRuleDto } from './create-promotion-rule.dto';
import { ApiProperty } from '@nestjs/swagger';
import { EPromotionType } from '../enums/promotion-type.enum';
import { EPromotionStatus } from '../enums/promotion-status.enum';

export class CreatePromotionDto {
  @ApiProperty({
    description: 'Name of the promotion',
    example: 'Summer Sale 2024',
  })
  @IsString()
  @MinLength(3)
  @MaxLength(100)
  name: string;

  @ApiProperty({
    description: 'Unique code for the promotion',
    example: 'SUMMER24',
  })
  @IsString()
  @MinLength(3)
  @MaxLength(100)
  code: string;

  @ApiProperty({
    description: 'Optional description of the promotion',
    required: false,
  })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({
    description: 'Type of promotion',
    enum: EPromotionType,
    example: EPromotionType.PERCENTAGE,
  })
  @IsEnum(EPromotionType)
  type: EPromotionType;

  @ApiProperty({
    description:
      'Discount value (percentage or fixed amount, depending on type)',
    example: 15,
  })
  @IsNumber()
  @Min(0)
  @Max(100)
  value: number;

  @ApiProperty({
    description: 'Date when promotion becomes active',
    required: false,
  })
  @IsDate()
  @IsOptional()
  @Type(() => Date)
  validFrom?: Date;

  @ApiProperty({
    description: 'Date when promotion expires',
    required: false,
  })
  @IsDate()
  @IsOptional()
  @Type(() => Date)
  validTo?: Date;

  @ApiProperty({
    description: 'Maximum number of times the promotion can be used',
    required: false,
  })
  @IsNumber()
  @IsOptional()
  @Min(1)
  usageLimit?: number;

  @ApiProperty({
    description: 'Minimum cart amount required to use the promotion',
    required: false,
  })
  @IsNumber()
  @IsOptional()
  @Min(0)
  minimumOrderAmount?: number;

  @ApiProperty({
    description: 'Current status of the promotion',
    enum: EPromotionStatus,
    default: EPromotionStatus.ACTIVE,
  })
  @IsEnum(EPromotionStatus)
  @IsOptional()
  status?: EPromotionStatus;

  @ApiProperty({
    description: 'Whether promotion is only for new customers',
    default: false,
  })
  @IsBoolean()
  @IsOptional()
  isForNewCustomers?: boolean;

  @ApiProperty({
    description: 'Whether promotion can be combined with other promotions',
    default: false,
  })
  @IsBoolean()
  @IsOptional()
  isCombinable?: boolean;

  @ApiProperty({
    description: 'Array of product IDs this promotion applies to',
    type: [String],
    required: false,
  })
  @IsArray()
  @IsUUID('4', { each: true })
  @IsOptional()
  productIds?: string[];

  @ApiProperty({
    description: 'Array of category IDs this promotion applies to',
    type: [String],
    required: false,
  })
  @IsArray()
  @IsUUID('4', { each: true })
  @IsOptional()
  categoryIds?: string[];

  @ApiProperty({
    description: 'Array of rules for this promotion',
    type: [CreatePromotionRuleDto],
    required: false,
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreatePromotionRuleDto)
  @IsOptional()
  rules?: CreatePromotionRuleDto[];
}
