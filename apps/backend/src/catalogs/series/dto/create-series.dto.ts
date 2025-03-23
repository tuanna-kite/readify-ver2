import { IsArray, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateSeriesDto {
  @ApiProperty({
    example: 'Learning JavaScript Series',
    description: 'The name of the book series',
  })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({
    example: 'learning-javascript-series',
    description: 'Unique slug identifier for the series',
  })
  @IsNotEmpty()
  @IsString()
  slug: string;

  @ApiProperty({
    example:
      'A comprehensive series covering JavaScript from beginner to advanced.',
    description: 'Description of the series',
  })
  @IsNotEmpty()
  @IsString()
  description: string;

  @ApiProperty({
    example: ['book-1', 'book-2'],
    description: 'List of product slugs included in the series',
    required: false,
    type: [String],
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  products?: string[];
}
