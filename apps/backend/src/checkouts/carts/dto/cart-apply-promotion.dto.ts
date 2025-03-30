import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CartApplyPromotionDto {
  @ApiProperty({
    description: 'Promotion code to apply to the cart',
    example: 'SUMMER2023',
  })
  @IsNotEmpty()
  @IsString()
  code: string;
}
