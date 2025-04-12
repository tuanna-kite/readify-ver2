import { ApiHideProperty, ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { EFavoriteType } from '../enums/favorite.type.enum';

/**
 * DTO for creating a new review.
 */
export class CreateFavoriteDto {
  /**
   * ID of the product being reviewed.
   */
  @ApiProperty({
    description: 'ID of the product being reviewed',
    example: '1234567890abcdef',
    required: true,
  })
  @IsString()
  @IsNotEmpty()
  referenceId: string;

  /**
   * Type of the review (e.g., product, bundle, series).
   */
  @ApiProperty({
    description: 'Type of the review (e.g., product, bundle, series)',
    example: EFavoriteType.PRODUCT,
    enum: EFavoriteType,
    required: true,
  })
  @IsEnum(EFavoriteType)
  @IsNotEmpty()
  type: EFavoriteType;

  /**
   * ID of the user writing the review.
   */
  @ApiHideProperty()
  @IsString()
  @IsOptional()
  userId?: string;
}
