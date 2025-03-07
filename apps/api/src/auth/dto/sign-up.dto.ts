import { IsEmail, MinLength } from 'class-validator';
import { Match } from '../../common/validators/match.validator';

export class SignUpDto {
  @IsEmail()
  email: string;

  @MinLength(8)
  password: string;

  @MinLength(8)
  @Match('password')
  passwordConfirmation: string;
}
