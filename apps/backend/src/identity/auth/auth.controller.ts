import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  Res,
} from '@nestjs/common';
import {
  ApiOperation,
  ApiBody,
  ApiOkResponse,
  ApiUnauthorizedResponse,
  ApiCreatedResponse,
  ApiConflictResponse,
  ApiBadRequestResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { AuthService } from './providers/auth.service';
import { SignInDto } from './dto/sign-in.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { SignUpDto } from './dto/sign-up.dto';
import { Response } from 'express';
import { IAuthToken } from './interfaces/auth-tokens.interface';
import User from '../users/user.entity';
import { SendEmailVerificationDto } from './dto/send-email-verification.dto';
import { SingInWithFirebaseDto } from './dto/sign-in-with-firebase.dto';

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

  @Post('firebase')
  @ApiOperation({
    summary: 'Firebase Authentication',
    description: 'Authenticates a user using Firebase credentials.',
  })
  @ApiBody({
    type: SingInWithFirebaseDto,
    description: 'Firebase authentication credentials',
  })
  @ApiOkResponse({
    description: 'User successfully authenticated with Firebase',
    schema: {
      example: {
        accessToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
        refreshToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
      },
    },
  })
  @ApiUnauthorizedResponse({
    description: 'Invalid Firebase credentials or authentication failed',
  })
  @ApiBadRequestResponse({
    description: 'Malformed request payload',
  })
  public signInWithFirebase(
    @Body() singInDto: SingInWithFirebaseDto,
  ): Promise<IAuthToken> {
    return this.authService.signInWithFirebase(singInDto);
  }

  /**
   * Authenticates a user with email and password.
   * @route POST /auth/sign-in
   * @param {SignInDto} signInDto - User credentials for authentication.
   * @returns {Promise<IAuthToken>} JWT tokens upon successful login.
   */
  @Post('sign-in')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'User Sign-In',
    description: 'Authenticates a user and returns access and refresh tokens.',
  })
  @ApiBody({ type: SignInDto, description: 'User login credentials' })
  @ApiOkResponse({
    description: 'User successfully authenticated',
    schema: {
      example: {
        accessToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
        refreshToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
      },
    },
  })
  @ApiUnauthorizedResponse({
    description: 'Invalid credentials or authentication failed',
  })
  public signIn(@Body() signInDto: SignInDto): Promise<IAuthToken> {
    return this.authService.signIn(signInDto);
  }

  /**
   * Registers a new user account.
   * @route POST /auth/sign-up
   * @param {SignUpDto} signUpDto - User details for registration.
   * @returns {Promise<User>} The newly created user.
   */
  @Post('sign-up')
  @ApiOperation({
    summary: 'User Sign-Up',
    description: 'Creates a new user account with email verification.',
  })
  @ApiBody({
    type: SignUpDto,
    description: 'User details for registration',
  })
  @ApiCreatedResponse({
    description: 'User successfully registered',
    schema: {
      example: {
        id: '550e8400-e29b-41d4-a716-446655440000',
        firstName: 'John',
        lastName: 'Doe',
        email: 'user@example.com',
        emailVerified: false,
        role: 'USER',
        groups: [],
        createdAt: '2024-03-07T12:00:00.000Z',
        updatedAt: '2024-03-07T12:00:00.000Z',
      },
    },
  })
  @ApiConflictResponse({
    description: 'User with this email already exists',
  })
  @ApiBadRequestResponse({
    description: 'Validation failed for request payload',
  })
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
  @ApiBearerAuth()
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
  @ApiOperation({
    summary: 'Refresh Access Token',
    description: 'Uses a refresh token to generate a new access token.',
  })
  @ApiBody({
    type: RefreshTokenDto,
    description: 'User refresh token',
  })
  @ApiOkResponse({
    description: 'Successfully generated new access token',
    schema: {
      example: {
        accessToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
        refreshToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
      },
    },
  })
  @ApiUnauthorizedResponse({
    description: 'Invalid or expired refresh token',
  })
  @ApiBadRequestResponse({
    description: 'Validation failed for request payload',
  })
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
  // @Post('social/google')
  // public signInWithGoogle() {}

  /**
   * Handles Google OAuth callback after successful authentication.
   * @route POST /auth/social/google/callback
   * @returns {Promise<{ accessToken: string, refreshToken: string }>} JWT tokens.
   */
  // @Post('social/google/callback')
  // public googleCallback() {}

  // ============================================================
  // Forgot Password & Email Verification Routes
  // ============================================================

  /**
   * Sends an email verification link to the user.
   * @route POST /auth/send-email-verification
   * @returns {Promise<{ message: string }>} Success message confirming email was sent.
   */
  @Post('send-email-verification')
  @ApiOperation({
    summary: 'Send Email Verification Link',
    description:
      'Sends an email verification link to the user’s email address.',
  })
  @ApiBody({
    type: SendEmailVerificationDto,
    description: 'User ID and email to send the verification link',
  })
  @ApiOkResponse({
    description: 'Verification email sent successfully',
    schema: {
      example: { message: 'Verification email sent successfully' },
    },
  })
  @ApiBadRequestResponse({
    description: 'Invalid user ID or email format',
  })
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
  @ApiOperation({
    summary: 'Verify Email',
    description: 'Verifies the user’s email using a verification token.',
  })
  @ApiBody({
    schema: {
      example: { token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' },
    },
    description: 'Email verification token',
  })
  @ApiOkResponse({
    description:
      'Email successfully verified. Returns new access and refresh tokens.',
    schema: {
      example: {
        accessToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
        refreshToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
      },
    },
  })
  @ApiUnauthorizedResponse({
    description: 'Invalid or expired verification token',
  })
  @ApiBadRequestResponse({
    description: 'Malformed request payload',
  })
  public verifyEmail(@Body('token') token: string): Promise<IAuthToken> {
    return this.authService.verifyEmail(token);
  }

  /**
   * Sends a password reset email to the user.
   * @route POST /auth/forgot-password
   * @returns {Promise<{ message: string }>} Success message if reset email is sent.
   */
  // @Post('forgot-password')
  // public forgotPassword() {}

  /**
   * Resets the user's password using a token.
   * @route POST /auth/reset-password
   * @returns {Promise<{ message: string }>} Confirmation message on successful password reset.
   */
  // @Post('reset-password')
  // public resetPassword() {}

  // ============================================================
  // Advanced Security Features (2FA, Logout from All Devices)
  // ============================================================

  /**
   * Enables Two-Factor Authentication (2FA) for the user.
   * @route POST /auth/enable-2fa
   * @returns {Promise<{ message: string, secret: string }>} Secret for 2FA activation.
   */
  // @Post('enable-2fa')
  // public enable2FA() {}

  /**
   * Verifies login with a Two-Factor Authentication (2FA) OTP.
   * @route POST /auth/verify-2fa
   * @returns {Promise<{ accessToken: string, refreshToken: string }>} JWT tokens upon successful 2FA verification.
   */
  // @Post('verify-2fa')
  // public verify2FA() {}

  /**
   * Logs the user out from all devices by revoking all refresh tokens.
   * @route POST /auth/sign-out-all
   * @returns {Promise<{ message: string }>} Logout confirmation message.
   */
  // @Post('sign-out-all')
  // public signOutAllDevices() {}
}
