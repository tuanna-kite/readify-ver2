import { IsInt, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateCartItemDto {
  /**
   * Quantity to update for the cart item.
   * Must be a non-negative integer. If set to 0, the item will be removed.
   */
  @ApiProperty({
    example: 3,
    description:
      'Quantity to update for the cart item. Set to 0 to remove the item.',
    minimum: 0,
    type: Number,
  })
  @IsInt()
  @Min(0)
  quantity: number;
}
