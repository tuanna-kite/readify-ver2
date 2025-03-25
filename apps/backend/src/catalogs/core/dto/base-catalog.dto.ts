import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ESortOrder } from '../../../common/enums/sort-order.enum';

/**
 * Base DTO for creating catalog entities
 */
export class BaseCatalogCreateDto {
  @IsString()
  @IsNotEmpty()
  slug?: string;

  @IsString()
  @IsOptional()
  description: string;
}

export class BaseCatalogFilterDto {
  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  @IsString()
  slug?: string;

  @IsOptional()
  @IsString()
  sortBy?: string;

  @IsOptional()
  @IsEnum(ESortOrder)
  sortOrder?: 'ASC' | 'DESC';
}
