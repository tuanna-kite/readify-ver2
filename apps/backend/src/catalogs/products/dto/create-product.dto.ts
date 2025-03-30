import {
  IsArray,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  MinLength,
} from 'class-validator';
import { BaseCatalogCreateDto } from '../../core/dto/base-catalog.dto';
import { EProductLabel } from '../enums/product-label.enum';

export class CreateProductDto extends BaseCatalogCreateDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  name: string;

  @IsString()
  @IsNotEmpty()
  shortDescription: string;

  @IsString()
  @MinLength(3)
  description: string;

  @IsInt()
  price: number;

  @IsInt()
  year: number;

  @IsArray()
  @IsUUID('all', { each: true })
  categories: string[];

  @IsUUID()
  author: string;

  @IsOptional()
  @IsUUID()
  series?: string;

  @IsOptional()
  @IsArray()
  @IsUUID('all', { each: true })
  bundles?: string[];

  @IsOptional()
  @IsArray()
  @IsUUID('all', { each: true })
  tags?: string[];

  @IsOptional()
  @IsEnum(EProductLabel)
  label?: EProductLabel;
}
