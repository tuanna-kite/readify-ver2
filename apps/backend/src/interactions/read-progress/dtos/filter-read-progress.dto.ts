import { BaseEntityFilterDto } from '../../../common/dto/base-filter-entity.dto';
import { ApiProperty } from '@nestjs/swagger';
import { IsEntity } from '../../../common/validators/is.entity';
import { Product } from '../../../catalogs/products/entities/product.entity';
import { IsOptional, IsString } from 'class-validator';
import User from '../../../identity/users/user.entity';

export class FilterReadProgressDto extends BaseEntityFilterDto {
  /**
   * ID of the product being reviewed.
   */
  @ApiProperty({
    description: 'ID of the product being reviewed',
    example: '1234567890abcdef',
    required: false,
  })
  @IsEntity({
    entity: Product,
  })
  @IsString()
  @IsOptional()
  productId?: string;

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
