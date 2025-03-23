import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/**
 * DTO for creating a new author.
 */
export class CreateAuthorDto {
  /**
   * Full name of the author.
   */
  @ApiProperty({
    description: 'Full name of the author',
    example: 'J.K. Rowling',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  /**
   * Unique slug used to reference the author.
   */
  @ApiProperty({
    description: 'Unique slug for the author (used in URLs and lookups)',
    example: 'jk-rowling',
  })
  @IsString()
  @IsNotEmpty()
  slug: string;

  /**
   * Short introduction or biography of the author.
   */
  @ApiProperty({
    description: 'Introduction or biography of the author',
    example: 'Author of the Harry Potter series',
  })
  @IsString()
  @IsNotEmpty()
  introduction: string;

  /**
   * Optional contact email of the author.
   */
  @ApiPropertyOptional({
    description: 'Contact email of the author (optional)',
    example: 'jk@example.com',
  })
  @IsOptional()
  @IsEmail()
  email?: string;

  /**
   * Optional Facebook profile link.
   */
  @ApiPropertyOptional({
    description: 'Link to the author’s Facebook profile (optional)',
    example: 'https://facebook.com/jk',
  })
  @IsOptional()
  @IsUrl()
  facebookProfile?: string;

  /**
   * Optional YouTube profile link.
   */
  @ApiPropertyOptional({
    description: 'Link to the author’s YouTube channel (optional)',
    example: 'https://youtube.com/jk',
  })
  @IsOptional()
  @IsUrl()
  youtubeProfile?: string;
}
