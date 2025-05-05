import { BaseEntityFilterDto } from '../../../common/dto/base-filter-entity.dto';
import { ApiProperty } from '@nestjs/swagger';
import { IsEntity } from '../../../common/validators/is.entity';
import { IsEnum, IsOptional, IsString } from 'class-validator';
import User from '../../../identity/users/user.entity';
import { EReviewType } from '../enums/review.type.enum';

export class FilterReviewDto extends BaseEntityFilterDto {
  /**
   * ID of the product being reviewed.
   */
  @ApiProperty({
    description: 'ID of the product being reviewed',
    example: '1234567890abcdef',
    required: false,
  })
  @IsString()
  @IsOptional()
  referenceId?: string;

  /**
   * Type of the review (e.g., product, bundle, series).
   */
  @ApiProperty({
    description: 'Type of the review (e.g., product, bundle, series)',
    example: EReviewType.PRODUCT,
    enum: EReviewType,
    required: false,
  })
  @IsEnum(EReviewType)
  @IsOptional()
  type?: EReviewType;

  /**
   * ID of the user writing the review.
   */
  @ApiProperty({
    description: 'ID of the user writing the review',
    example: '1234567890abcdef',
    required: false,
  })
  @IsEntity({
    entity: User,
  })
  @IsString()
  @IsOptional()
  userId?: string;
}
