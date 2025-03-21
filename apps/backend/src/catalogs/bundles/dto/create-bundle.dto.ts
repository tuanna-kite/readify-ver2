import { IsArray, IsInt, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateBundleDto {
  @ApiProperty({
    example: 'Summer Reading Bundle',
    description: 'The display name of the bundle',
  })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({
    example: 'summer-reading-bundle',
    description: 'Unique slug used to identify the bundle',
  })
  @IsNotEmpty()
  @IsString()
  slug: string;

  @ApiProperty({
    example: 20,
    description: 'Discount percentage applied to the bundle (e.g., 20%)',
  })
  @IsNotEmpty()
  @IsInt()
  discount: number;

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
