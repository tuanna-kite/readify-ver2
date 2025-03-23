import {
  IsArray,
  IsInt,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateProductDto {
  @ApiProperty({ example: 'Book Title', description: 'Title of the product' })
  @IsString()
  @MinLength(3)
  title: string;

  @ApiProperty({
    example: 'book-title',
    description: 'Slug used for SEO-friendly URLs',
  })
  @IsString()
  @MinLength(3)
  slug: string;

  @ApiProperty({
    example: 'Detailed description about the book.',
    description: 'Full description of the product',
  })
  @IsString()
  @MinLength(3)
  description: string;

  @ApiProperty({ example: 150000, description: 'Price of the product in VND' })
  @IsInt()
  price: number;

  @ApiProperty({ example: 2024, description: 'Published year of the product' })
  @IsInt()
  year: number;

  @ApiProperty({
    example: ['fiction', 'novel'],
    description: 'List of category slugs the product belongs to',
  })
  @IsArray()
  @IsString({ each: true })
  categories: string[];

  @ApiProperty({ example: 'j-k-rowling', description: 'Slug of the author' })
  @IsString()
  author: string;

  @ApiPropertyOptional({
    example: 'harry-potter-series',
    description: 'Optional slug of the series',
  })
  @IsOptional()
  @IsString()
  series?: string;

  @ApiPropertyOptional({
    example: ['bundle-1', 'bundle-2'],
    description: 'Optional list of bundle slugs the product is part of',
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  bundles?: string[];

  @ApiPropertyOptional({
    example: ['fantasy', 'magic'],
    description: 'Optional list of tags for this product',
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];
}
