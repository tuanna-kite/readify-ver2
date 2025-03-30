import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { BaseEntityFilterDto } from '../../../common/dto/base-filter-entity.dto';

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

export class BaseCatalogFilterDto extends BaseEntityFilterDto {
  @IsOptional()
  @IsString()
  slug?: string;
}
