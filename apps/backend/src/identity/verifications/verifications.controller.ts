import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiOkResponse,
  ApiBadRequestResponse,
  ApiBody,
} from '@nestjs/swagger';
import { VerificationsService } from './providers/verifications.service';

@ApiTags('Email Verification')
@Controller('verification')
export class VerificationsController {
  constructor(private readonly verificationService: VerificationsService) {}

  @Post('send-otp')
  @ApiOperation({
    summary: 'Send OTP',
    description: 'Sends a 6-digit OTP to the user’s email',
  })
  @ApiBody({ schema: { example: { email: 'user@example.com' } } })
  @ApiOkResponse({ description: 'OTP has been sent to your email' })
  @ApiBadRequestResponse({ description: 'User not found' })
  @HttpCode(HttpStatus.OK)
  async sendOtp(@Body('email') email: string) {
    return this.verificationService.generateAndSendOtp(email);
  }

  @Post('verify-otp')
  @ApiOperation({
    summary: 'Verify OTP',
    description: 'Validates the OTP and verifies the user’s email',
  })
  @ApiBody({
    schema: { example: { email: 'user@example.com', otp: '123456' } },
  })
  @ApiOkResponse({ description: 'Email successfully verified' })
  @ApiBadRequestResponse({ description: 'Invalid or expired OTP' })
  @HttpCode(HttpStatus.OK)
  async verifyOtp(@Body('email') email: string, @Body('otp') otp: string) {
    return this.verificationService.verifyOtp(email, otp);
  }
}
