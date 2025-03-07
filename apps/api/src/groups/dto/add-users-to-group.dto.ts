import { IsArray, IsNotEmpty, IsUUID } from 'class-validator';

export class AddUsersToGroupDto {
  @IsNotEmpty()
  @IsArray()
  @IsUUID('4', { each: true })
  users: string[];
}
