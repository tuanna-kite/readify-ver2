import {
  IsArray,
  IsBoolean,
  IsEnum,
  IsNumber,
  IsOptional,
  IsUUID,
} from 'class-validator';
import { EDiscountType } from '../enums/discount-type.enum';

export class CreateDiscountDto {
  @IsEnum(EDiscountType)
  type: EDiscountType;

  @IsNumber()
  value: number;

  @IsOptional()
  @IsBoolean()
  applyToAllUsers?: boolean;

  @IsOptional()
  @IsBoolean()
  applyToAllProducts?: boolean;

  @IsOptional()
  @IsArray()
  @IsUUID('all', { each: true })
  userIds?: string[];

  @IsOptional()
  @IsArray()
  @IsUUID('all', { each: true })
  productIds?: string[];
}
