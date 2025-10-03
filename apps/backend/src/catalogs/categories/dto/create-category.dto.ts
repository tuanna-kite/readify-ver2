import { IsNotEmpty, IsOptional, IsString, IsUUID } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { BaseCatalogCreateDto } from '../../core/dto/base-catalog.dto';

export class CreateCategoryDto extends BaseCatalogCreateDto {
  @ApiProperty({
    description: 'Name of the category',
    example: 'Science',
  })
  @IsNotEmpty()
  @IsString()
  name: string

  @ApiProperty({
    description: 'Description of the category',
    example: 'Science Description',
  })
  @IsNotEmpty()
  @IsString()
  description: string;

  @ApiPropertyOptional({
    description: 'Slug of the parent category (for sub-categories)',
    example: 'education',
  })
  @IsOptional()
  @IsUUID()
  parentId?: string;
}
