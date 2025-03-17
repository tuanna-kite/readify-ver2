import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  Res,
} from '@nestjs/common';
import { AuthService } from './providers/auth.service';
import { SignInDto } from './dto/sign-in.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { SignUpDto } from './dto/sign-up.dto';
import { Response } from 'express';
import { IAuthToken } from './interfaces/auth-tokens.interface';
import User from '../users/user.entity';
import { SendEmailVerificationDto } from './dto/send-email-verification.dto';

@Controller('auth')
export class AuthController {
  /**
   * Initializes the AuthController.
   * @param {AuthService} authService - Service handling authentication logic.
   */
  constructor(private authService: AuthService) {}

  // ============================================================
  // Authentication Routes
  // ============================================================

  /**
   * Authenticates a user with email and password.
   * @route POST /auth/sign-in
   * @param {SignInDto} signInDto - User credentials for authentication.
   * @returns {Promise<IAuthToken>} JWT tokens upon successful login.
   */
  @Post('sign-in')
  @HttpCode(HttpStatus.OK)
  public signIn(@Body() signInDto: SignInDto): Promise<IAuthToken> {
    return this.authService.signIn(signInDto);
  }

  /**
   * Registers a new user account.
   * @route POST /auth/sign-up
   * @param {SignUpDto} signUpDto - User details for registration.
   * @returns {Promise<User>} Success message if registration is successful.
   */
  @Post('sign-up')
  public signUp(@Body() signUpDto: SignUpDto): Promise<User> {
    return this.authService.signUp(signUpDto);
  }

  /**
   * Logs out the user by clearing authentication cookies.
   * @route POST /auth/sign-out
   * @param {Response} response - Express response object to clear cookies.
   * @returns { message: string } Logout confirmation message.
   */
  @Post('sign-out')
  @HttpCode(HttpStatus.OK)
  public signOut(@Res() response: Response): { message: string } {
    return this.authService.signOut(response);
  }

  /**
   * Refreshes access token using a valid refresh token.
   * @route POST /auth/refresh-token
   * @param {RefreshTokenDto} refreshTokenDto - Refresh token data.
   * @returns {Promise<IAuthToken>} New JWT tokens.
   */
  @Post('refresh-token')
  @HttpCode(HttpStatus.OK)
  public refreshToken(
    @Body() refreshTokenDto: RefreshTokenDto,
  ): Promise<IAuthToken> {
    return this.authService.refreshTokens(refreshTokenDto);
  }

  /**
   * Initiates login with Google OAuth.
   * @route POST /auth/social/google
   * @returns {Promise<{ url: string }>} Google OAuth URL for redirection.
   */
  @Post('social/google')
  public signInWithGoogle() {}

  /**
   * Handles Google OAuth callback after successful authentication.
   * @route POST /auth/social/google/callback
   * @returns {Promise<{ accessToken: string, refreshToken: string }>} JWT tokens.
   */
  @Post('social/google/callback')
  public googleCallback() {}

  // ============================================================
  // Forgot Password & Email Verification Routes
  // ============================================================

  /**
   * Sends an email verification link to the user.
   * @route POST /auth/send-email-verification
   * @returns {Promise<{ message: string }>} Success message confirming email was sent.
   */
  @Post('send-email-verification')
  public sendEmailVerification(
    @Body() sendEmailVerificationDto: SendEmailVerificationDto,
  ): Promise<{ message: string }> {
    return this.authService.sendEmailVerification(sendEmailVerificationDto);
  }

  /**
   * Verifies the user's email using a verification token.
   * @route POST /auth/verification
   * @param {string} token - Email verification token.
   * @returns {Promise<IAuthToken>} Confirmation message on successful verification.
   */
  @Post('verification')
  @HttpCode(HttpStatus.OK)
  public verifyEmail(@Body('token') token: string): Promise<IAuthToken> {
    return this.authService.verifyEmail(token);
  }

  /**
   * Sends a password reset email to the user.
   * @route POST /auth/forgot-password
   * @returns {Promise<{ message: string }>} Success message if reset email is sent.
   */
  @Post('forgot-password')
  public forgotPassword() {}

  /**
   * Resets the user's password using a token.
   * @route POST /auth/reset-password
   * @returns {Promise<{ message: string }>} Confirmation message on successful password reset.
   */
  @Post('reset-password')
  public resetPassword() {}

  // ============================================================
  // Advanced Security Features (2FA, Logout from All Devices)
  // ============================================================

  /**
   * Enables Two-Factor Authentication (2FA) for the user.
   * @route POST /auth/enable-2fa
   * @returns {Promise<{ message: string, secret: string }>} Secret for 2FA activation.
   */
  @Post('enable-2fa')
  public enable2FA() {}

  /**
   * Verifies login with a Two-Factor Authentication (2FA) OTP.
   * @route POST /auth/verify-2fa
   * @returns {Promise<{ accessToken: string, refreshToken: string }>} JWT tokens upon successful 2FA verification.
   */
  @Post('verify-2fa')
  public verify2FA() {}

  /**
   * Logs the user out from all devices by revoking all refresh tokens.
   * @route POST /auth/sign-out-all
   * @returns {Promise<{ message: string }>} Logout confirmation message.
   */
  @Post('sign-out-all')
  public signOutAllDevices() {}
}
