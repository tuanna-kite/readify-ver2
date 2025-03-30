import { IsArray, IsNotEmpty, IsString, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { BaseCatalogCreateDto } from '../../core/dto/base-catalog.dto';

export class CreateBundleDto extends BaseCatalogCreateDto {
  @ApiProperty({
    example: 'Summer Reading Bundle',
    description: 'The display name of the bundle',
  })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({
    example: 20,
    description: 'Discount percentage applied to the bundle (e.g., 20%)',
  })
  @IsArray()
  @IsUUID('all', { each: true })
  discounts: string[];

  @ApiProperty({
    example: ['product-slug-1', 'product-slug-2'],
    description: 'List of product slugs to be included in the bundle',
    type: [String],
  })
  @IsNotEmpty()
  @IsArray()
  @IsString({ each: true })
  products: string[];
}
