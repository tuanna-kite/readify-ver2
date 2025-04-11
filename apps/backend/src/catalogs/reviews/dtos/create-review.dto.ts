import { ApiHideProperty, ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsOptional, IsString, Max, Min, Validate } from 'class-validator';
import { Product } from '../../products/entities/product.entity';
import { IsEntity } from '../../../common/validators/is.entity';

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
  @IsEntity({
    entity: Product
  })
  @IsString()
  @IsNotEmpty()
  productId: string;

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