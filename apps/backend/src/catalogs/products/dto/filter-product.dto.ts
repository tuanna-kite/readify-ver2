import {
  IsArray,
  IsBoolean,
  IsEnum,
  IsOptional,
  IsString,
} from 'class-validator';
import { EProductLabel } from '../enums/product-label.enum';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class FilterProductDto {
  @ApiPropertyOptional({
    example: 'programming',
    description: 'Slug of the category to filter by',
  })
  @IsOptional()
  @IsString()
  categorySlug?: string;

  @ApiPropertyOptional({
    example: 'beginner-series',
    description: 'Slug of the series to filter by',
  })
  @IsOptional()
  @IsString()
  seriesSlug?: string;

  @ApiPropertyOptional({
    example: 'starter-bundle',
    description: 'Slug of the bundle to filter by',
  })
  @IsOptional()
  @IsString()
  bundleSlug?: string;

  @ApiPropertyOptional({
    example: ['fantasy', 'bestseller'],
    description: 'List of tag slugs to filter products by',
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tagSlugs?: string[];

  @ApiPropertyOptional({
    example: EProductLabel.HOT,
    enum: EProductLabel,
    description: 'Label to filter by (e.g., hot, trending, new, exclusive)',
  })
  @IsOptional()
  @IsEnum(EProductLabel)
  label?: EProductLabel;

  @ApiPropertyOptional({
    example: true,
    description: 'Whether to filter for best sellers',
  })
  @IsOptional()
  @IsBoolean()
  bestSeller?: boolean;

  @ApiPropertyOptional({
    example: true,
    description: 'Whether to filter for flash sale products',
  })
  @IsOptional()
  @IsBoolean()
  flashSale?: boolean;

  @ApiPropertyOptional({
    example: 'clean code',
    description: 'Keyword to search products by title or description',
  })
  @IsOptional()
  @IsString()
  search?: string;
}
