import { BaseCatalogFilterDto } from '../../core/dto/base-catalog.dto';
import { IsBoolean, IsOptional, IsString, IsUUID } from 'class-validator';
import { Transform } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class FilterCategoryDto extends BaseCatalogFilterDto {
  /**
   * Filter by parent category
   * @example true
   */
  @ApiProperty({
    description: 'Filter by parent category',
    type: Boolean,
    required: false,
    default: false,
    example: true,
  })
  @Transform(({ value }) => value === 'true')
  @IsBoolean()
  @IsOptional()
  isParent?: boolean;

  /**
   * Filter by parent category
   * @example "1234567890"
   */
  @ApiProperty({
    description: 'Filter by parent category',
    type: String,
    required: false,
    default: null,
    example: '1234567890',
  })
  @IsUUID()
  @IsString()
  @IsOptional()
  parentId?: string;
}
