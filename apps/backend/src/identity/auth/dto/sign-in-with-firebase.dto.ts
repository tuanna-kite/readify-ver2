import { IsNotEmpty, IsString } from 'class-validator';

export class SingInWithFirebaseDto {
  @IsNotEmpty()
  @IsString()
  idToken: string;

}