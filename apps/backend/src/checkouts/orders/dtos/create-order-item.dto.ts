import { EOrderItemType } from '../enums/order-item.type.enum';
import { IsEnum, IsNotEmpty, IsUUID } from 'class-validator';

export class CreateOrderItemDto {
  @IsEnum(EOrderItemType)
  @IsNotEmpty()
  type: EOrderItemType;

  @IsUUID()
  @IsNotEmpty()
  referenceId: string;
}
