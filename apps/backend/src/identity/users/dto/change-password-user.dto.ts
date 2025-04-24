import { IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

export class ChangePasswordUserDto {
  /**
   * The current password of the user.
   */
  @IsString()
  @IsNotEmpty()
  @MinLength(8)
  @MaxLength(96)
  currentPassword: string;

  /**
   * The new password for the user.
   */
  @IsString()
  @IsNotEmpty()
  @MinLength(8)
  @MaxLength(96)
  newPassword: string;
}
