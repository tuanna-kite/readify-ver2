import { IsArray, IsNotEmpty, IsOptional, IsUUID } from 'class-validator';

export class CreateGroupDto {
  @IsNotEmpty()
  name: string;

  @IsNotEmpty()
  slug: string;

  @IsOptional()
  @IsArray()
  @IsUUID('all', { each: true })
  permissions?: string[];
}
