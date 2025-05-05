import {
  IsEnum,
  IsObject,
  IsOptional,
  IsString,
} from 'class-validator';
import { EOrderStatus } from '../enums/order-status.enum';

export class UpdateOrderDto {
  @IsString()
  @IsOptional()
  note?: string;

  @IsObject()
  @IsOptional()
  metadata?: Record<string, any>;

  @IsEnum(EOrderStatus)
  @IsOptional()
  status: EOrderStatus;
}
