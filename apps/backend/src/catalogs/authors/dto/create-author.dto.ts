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
    example: 'Nguyễn Nhật Ánh',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  /**
   * Unique slug used to reference the author.
   */
  @ApiProperty({
    description: 'Unique slug for the author (used in URLs and lookups)',
    example: 'nguyen-nhat-anh',
  })
  @IsString()
  @IsNotEmpty()
  slug: string;

  /**
   * Short introduction or biography of the author.
   */
  @ApiProperty({
    description: 'Introduction or biography of the author',
    example:
      'Nguyễn Nhật Ánh is a Vietnamese author known for his books for teenagers...',
  })
  @IsString()
  @IsNotEmpty()
  introduction: string;

  /**
   * Optional contact email of the author.
   */
  @ApiPropertyOptional({
    description: 'Contact email of the author (optional)',
    example: 'author@example.com',
  })
  @IsOptional()
  @IsEmail()
  email?: string;

  /**
   * Optional Facebook profile link.
   */
  @ApiPropertyOptional({
    description: 'Link to the author’s Facebook profile (optional)',
    example: 'https://www.facebook.com/authorpage',
  })
  @IsOptional()
  @IsUrl()
  facebookProfile?: string;

  /**
   * Optional YouTube profile link.
   */
  @ApiPropertyOptional({
    description: 'Link to the author’s YouTube channel (optional)',
    example: 'https://www.youtube.com/@authoryoutube',
  })
  @IsOptional()
  @IsUrl()
  youtubeProfile?: string;
}
