import {
  IsBoolean,
  IsEnum,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  Min,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';
import { EProductLabel } from '../enums/product-label.enum';
import { BaseCatalogFilterDto } from '../../core/dto/base-catalog.dto';

export class FilterProductDto extends BaseCatalogFilterDto {
  ids?: string[];

  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsUUID()
  authorId?: string;

  @IsOptional()
  @IsUUID()
  categoryId?: string;

  @IsOptional()
  @IsUUID()
  seriesId?: string;

  @IsOptional()
  @IsUUID()
  tagId?: string;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  @Min(0)
  minPrice?: number;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  @Min(0)
  maxPrice?: number;

  @IsOptional()
  @IsInt()
  @Type(() => Number)
  year?: number;

  @IsOptional()
  @IsEnum(EProductLabel)
  label?: EProductLabel;

  @Transform(({ value }) => value === 'true')
  @IsBoolean()
  @IsOptional()
  isExclusive?: boolean;
}
