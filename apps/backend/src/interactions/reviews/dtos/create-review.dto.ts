import { ApiHideProperty, ApiProperty } from '@nestjs/swagger';
import {
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';
import { EReviewType } from '../enums/review.type.enum';

/**
 * DTO for creating a new review.
 */
export class CreateReviewDto {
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
    example: EReviewType.PRODUCT,
    enum: EReviewType,
    required: true,
  })
  @IsEnum(EReviewType)
  @IsNotEmpty()
  type: EReviewType;

  /**
   * ID of the user writing the review.
   */
  @ApiHideProperty()
  @IsString()
  @IsOptional()
  userId?: string;

  /**
   * Rating given by the user.
   */
  @ApiProperty({
    description: 'Rating given by the user (1-5)',
    example: 4,
    required: true,
  })
  @Max(5)
  @Min(1)
  @IsInt()
  @IsNotEmpty()
  rating: number;

  /**
   * Content of the review.
   */
  @ApiProperty({
    description: 'Content of the review',
    example: 'This product is amazing!',
    required: true,
  })
  @IsString()
  @IsNotEmpty()
  content: string;
}
