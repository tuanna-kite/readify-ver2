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
import { EProductLabel, EProductStatus } from '../enums/product-label.enum';

export class CreateProductDto extends BaseCatalogCreateDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  name: string;

  @IsOptional()
  @IsString()
  slug?: string;

  @IsString()
  @IsNotEmpty()
  thumbnail: string;

  @IsString()
  @IsNotEmpty()
  file: string;

  @IsString()
  @IsNotEmpty()
  summary: string;

  @IsString()
  @MinLength(3)
  description: string;

  @IsInt()
  price: number;

  @IsOptional()
  @IsInt()
  originalPrice?: number;

  @IsInt()
  year: number;

  @IsArray()
  @IsUUID('all', { each: true })
  categories: string[];

  @IsUUID()
  author: string;

  @IsOptional()
  @IsArray()
  @IsUUID('all', { each: true })
  tags?: string[];

  @IsOptional()
  @IsEnum(EProductLabel)
  label?: EProductLabel;

  @IsOptional()
  @IsInt()
  stock: number = 0;

  @IsNotEmpty()
  @IsString()
  code: string;

  @IsOptional()
  @IsString()
  publisher?: string;

  @IsOptional()
  @IsInt()
  numberOfPages:number = 0;

  @IsOptional()
  @IsEnum(EProductStatus)
  status?: EProductStatus = EProductStatus.DRAFT;
}
