import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsArray,
  IsUUID,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ApplyPromotionDto {
  @ApiProperty({ description: 'Promotion code to apply' })
  @IsString()
  @IsNotEmpty()
  code: string;

  @ApiProperty({ description: 'User ID (optional)', required: false })
  @IsOptional()
  @IsUUID()
  userId?: string | null;

  @ApiProperty({ description: 'Cart items' })
  @IsArray()
  @IsUUID('all', { each: true })
  items: string[];
}
