import { IsArray, IsNotEmpty, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * DTO for adding users to a group.
 */
export class AddUsersToGroupDto {
  /**
   * List of user IDs (UUID format) to be added to the group.
   * Must be a non-empty array of valid UUIDs.
   */
  @ApiProperty({
    description: 'Array of user UUIDs to be added to the group',
    example: [
      'de89a6a1-2d9a-4c26-8916-472bdf8ea9ce',
      'ab3fce91-558d-4c21-bf44-9f75ec3c2109',
    ],
    type: [String],
    format: 'uuid',
  })
  @IsNotEmpty()
  @IsArray()
  @IsUUID('all', { each: true })
  users: string[];
}
