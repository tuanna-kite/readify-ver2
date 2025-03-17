import {
  IsArray,
  IsInt,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';

export class CreateProductDto {
  @IsString()
  @MinLength(3)
  title: string;

  @IsString()
  @MinLength(3)
  slug: string;

  @IsString()
  @MinLength(3)
  description: string;

  @IsInt()
  price: number;

  @IsInt()
  year: number;

  @IsArray()
  @IsString({ each: true })
  categories: string[];

  @IsString()
  author: string;

  @IsOptional()
  @IsString()
  series?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  bundles?: string[];

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];
}
