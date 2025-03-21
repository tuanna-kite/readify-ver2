import { IsArray, IsNotEmpty, IsOptional, IsUUID } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/**
 * DTO for creating a new user group with optional permissions.
 */
export class CreateGroupDto {
  /**
   * The name of the group (e.g., "Marketing", "Sales").
   */
  @ApiProperty({
    description: 'The display name of the group',
    example: 'Marketing',
  })
  @IsNotEmpty()
  name: string;

  /**
   * The unique slug used for referencing the group.
   */
  @ApiProperty({
    description: 'Unique slug for the group (used in URLs or lookups)',
    example: 'marketing',
  })
  @IsNotEmpty()
  slug: string;

  /**
   * Optional list of permission UUIDs assigned to the group.
   */
  @ApiPropertyOptional({
    description: 'Array of permission UUIDs to assign to the group',
    example: ['create_voucher', 'create_flash_sale'],
    type: [String],
    format: 'action_resource',
  })
  @IsOptional()
  @IsArray()
  permissions?: string[];
}
