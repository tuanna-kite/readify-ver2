import { IsEnum, IsOptional, IsString, IsUUID, Min } from 'class-validator';
import { ECartItemType } from '../enums/cart-item.type.enum';
import { ApiHideProperty, ApiProperty } from '@nestjs/swagger';

export class CreateCartItemDto {
  /**
   * UUID of the item to be added to the cart.
   * This can be a product, bundle, or series ID depending on the itemType.
   */
  @ApiProperty({
    example: '1cb9c5a2-cbf2-4cee-a71d-21281681a2c4',
    description:
      'UUID of the item to add to the cart (product, bundle, or series)',
    type: String,
    format: 'uuid',
  })
  @IsUUID()
  referenceId: string;

  /**
   * Type of the item being added to the cart.
   * Must be one of the defined cart item types: product, bundle, or series.
   */
  @ApiProperty({
    enum: ECartItemType,
    example: ECartItemType.PRODUCT,
    description: 'Type of the item: product | series | bundle',
  })
  @IsEnum(ECartItemType)
  type: ECartItemType;

  /**
   * ID of the user associated with the cart item.
   */
  @ApiHideProperty()
  @IsString()
  @IsOptional()
  userId?: string;
}
