import { IsEmail, IsNotEmpty, IsUUID } from 'class-validator';

export class SendEmailVerificationDto {
  @IsNotEmpty()
  @IsUUID()
  id: string;

  @IsNotEmpty()
  @IsEmail()
  email: string;
}
