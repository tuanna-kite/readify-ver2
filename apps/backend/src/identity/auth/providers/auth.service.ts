import { Injectable } from '@nestjs/common';
import { SignInDto } from '../dto/sign-in.dto';
import { SignInProvider } from './sign-in.provider';
import { RefreshTokenProvider } from './refresh-token.provider';
import { RefreshTokenDto } from '../dto/refresh-token.dto';
import { SignUpProvider } from './sign-up.provider';
import { SignUpDto } from '../dto/sign-up.dto';
import { EmailVerificationProvider } from './email-verification.provider';
import { IAuthToken } from '../interfaces/auth-tokens.interface';
import { Response } from 'express';
import { SendEmailVerificationDto } from '../dto/send-email-verification.dto';
import { SingInWithFirebaseDto } from '../dto/sign-in-with-firebase.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly signInProvider: SignInProvider,
    private readonly refreshTokenProvider: RefreshTokenProvider,
    private readonly signUpProvider: SignUpProvider,
    private readonly emailVerificationProvider: EmailVerificationProvider,
  ) {}

  public signInWithFirebase(
    signInDto: SingInWithFirebaseDto,
  ): Promise<IAuthToken> {
    return this.signInProvider.signInWithFirebase(signInDto);
  }

  public signIn(signInDto: SignInDto) {
    return this.signInProvider.signIn(signInDto);
  }

  public signUp(signUpDto: SignUpDto) {
    return this.signUpProvider.signUp(signUpDto);
  }

  public async refreshTokens(refreshTokenDto: RefreshTokenDto) {
    return this.refreshTokenProvider.refreshToken(refreshTokenDto);
  }

  public async verifyEmail(token: string): Promise<IAuthToken> {
    return this.emailVerificationProvider.verifyToken(token);
  }

  /**
   * Logs out the user by clearing cookies.
   * @param {Response} response Express response object
   */
  public signOut(response: Response) {
    response.clearCookie('access_token', { httpOnly: true, secure: true });
    response.clearCookie('refresh_token', { httpOnly: true, secure: true });
    return { message: 'User successfully logged out' };
  }

  public sendEmailVerification(
    sendEmailVerificationDto: SendEmailVerificationDto,
  ) {
    return this.emailVerificationProvider.sendEmailVerification(
      sendEmailVerificationDto,
    );
  }
}
