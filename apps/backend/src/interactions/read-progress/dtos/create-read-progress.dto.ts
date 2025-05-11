import { ApiHideProperty, ApiProperty } from '@nestjs/swagger';
import {
  IsEnum,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsObject,
  IsOptional,
  IsPositive,
  IsString,
} from 'class-validator';
import { EReadProgressStatus } from '../enums/read-progress.status.enum';

/**
 * DTO for creating a new review.
 */
export class CreateReadProgressDto {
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
  productId: string;

  /**
   * ID of the user writing the review.
   */
  @ApiHideProperty()
  @IsString()
  @IsOptional()
  userId?: string;

  /**
   * Chapter number of the product.
   */
  @ApiProperty({
    description: 'Chapter number of the product',
    example: 1,
    required: false,
  })
  @IsInt()
  @IsPositive()
  @IsOptional()
  chapter?: number;

  /**
   * Page number of the product.
   */

  @ApiProperty({
    description: 'Page number of the product',
    example: 1,
    required: false,
  })
  @IsInt()
  @IsPositive()
  @IsOptional()
  page?: number;

  /**
   * Status of the read progress.
   */
  @ApiProperty({
    description: 'Status of the read progress',
    example: EReadProgressStatus.IN_PROGRESS,
    enum: EReadProgressStatus,
    required: false,
  })
  @IsString()
  @IsOptional()
  @IsEnum(EReadProgressStatus)
  status?: EReadProgressStatus;

  /**
   * Metadata related to the read progress.
   */
  @ApiProperty({
    description: 'Metadata related to the read progress',
    example: { notes: 'Interesting chapter!' },
    required: false,
  })
  @IsObject()
  @IsOptional()
  metadata?: Record<string, any>;
}
