import { CreateOrderItemDto } from './create-order-item.dto';
import {
  ArrayMinSize,
  ArrayNotEmpty, IsBoolean,
  IsNotEmpty,
  IsObject,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';

export class CreateOrderDto {
  @IsString()
  @IsOptional()
  note?: string;

  @ValidateNested()
  @ArrayMinSize(1)
  @ArrayNotEmpty()
  @IsNotEmpty()
  items: Array<CreateOrderItemDto>;

  @IsObject()
  @IsOptional()
  metadata?: Record<string, any>;

  @IsBoolean()
  @IsOptional()
  isCart?: boolean;
}
