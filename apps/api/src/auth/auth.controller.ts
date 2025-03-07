import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { AuthService } from './providers/auth.service';
import { SignInDto } from './dto/sign-in.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { SignUpDto } from './dto/sign-up.dto';

@Controller('auth')
export class AuthController {
  // ============================================================
  // Add Dependencies Injection
  // ============================================================
  constructor(private authService: AuthService) {}

  // ============================================================
  // Authentication Routes
  // ============================================================

  /**
   * User - Sign In: Log in with email & password
   */
  @Post('sign-in')
  @HttpCode(HttpStatus.OK)
  public signIn(@Body() signInDto: SignInDto) {
    return this.authService.signIn(signInDto);
  }

  /**
   * TODO: User - Sign Up: Register a new account
   */
  @Post('sign-up')
  public signUp(@Body() signUpDto: SignUpDto) {
    return signUpDto;
  }

  /**
   * TODO: User - Sign Out: Log out and clear JWT cookies
   */
  @Post('sign-out')
  public signOut() {}

  /**
   * Refresh JWT (Refresh Token)
   */
  @Post('refresh-token')
  @HttpCode(HttpStatus.OK)
  public refreshToken(@Body() refreshTokenDto: RefreshTokenDto) {
    return this.authService.refreshTokens(refreshTokenDto);
  }

  /**
   * TODO: Log in with Google OAuth
   */
  @Post('social/google')
  public signInWithGoogle() {}

  /**
   * TODO: Callback after Google authentication
   */
  @Post('social/google/callback')
  public googleCallback() {}

  // ============================================================
  // Forgot Password & Email Verification Routes
  // ============================================================

  /**
   * TODO: Send email verification link with token
   */
  @Post('send-email-verification')
  public sendEmailVerification() {}

  /**
   * TODO: Verify email using a token
   */
  @Post('verify-email')
  public verifyEmail() {}

  /**
   * TODO: Request a password reset email
   */
  @Post('forgot-password')
  public forgotPassword() {}

  /**
   * TODO: Reset password using token
   */
  @Post('reset-password')
  public resetPassword() {}

  // ============================================================
  // Advanced Security Features (2FA, Logout from All Devices)
  // ============================================================

  /**
   * TODO: Enable Two-Factor Authentication (2FA)
   */
  @Post('enable-2fa')
  public enable2FA() {}

  /**
   * TODO: Verify login with 2FA OTP
   */
  @Post('verify-2fa')
  public verify2FA() {}

  /**
   * TODO: Log out from all devices
   */
  @Post('sign-out-all')
  public signOutAllDevices() {}
}
