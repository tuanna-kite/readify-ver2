import { BadRequestException, Injectable } from '@nestjs/common';
import { VerificationCode } from '../verification-code.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EmailQueueService } from '../../../common/modules/email/queue/email-queue.service';
import { UsersService } from '../../users/providers/users.service';

/**
 * Service for handling email verification via OTP.
 * Provides functionality to generate, send, and verify OTPs.
 */
@Injectable()
export class VerificationsService {
  /**
   * Constructor: Dependency Injection for services and repositories.
   */
  constructor(
    @InjectRepository(VerificationCode)
    private readonly repository: Repository<VerificationCode>,
    private readonly emailQueueService: EmailQueueService,
    private readonly usersService: UsersService,
  ) {}

  /**
   * Generates a 6-digit OTP, saves it to the database, and sends it to the user's email.
   * Previous OTPs are invalidated before generating a new one.
   *
   * @param {string} email - The email of the user requesting verification.
   * @returns {Promise<{ message: string }>} - Confirmation message.
   * @throws {BadRequestException} - If the user's email is already verified.
   */
  async generateAndSendOtp(email: string): Promise<{ message: string }> {
    // Fetch user and check if email is already verified
    const user = await this.usersService.findOneByEmail(email);
    if (user.emailVerified) {
      throw new BadRequestException('Email is already verified');
    }

    // Expire previous OTPs
    await this.repository.update(
      { user: { id: user.id }, used: false },
      { used: true },
    );

    // Generate a new 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Save OTP to the database
    const verificationCode = this.repository.create({ otp, user });
    await this.repository.save(verificationCode);

    // Send OTP via email queue
    await this.emailQueueService.sendOtp(user, otp);

    return { message: 'OTP has been sent to your email' };
  }

  /**
   * Verifies the OTP provided by the user.
   * OTP must be valid, unused, and within the 5-minute expiration window.
   *
   * @param {string} email - The email associated with the OTP.
   * @param {string} otp - The one-time password to be verified.
   * @returns {Promise<{ message: string }>} - Confirmation message upon successful verification.
   * @throws {BadRequestException} - If the OTP is incorrect, expired, or already used.
   */
  async verifyOtp(email: string, otp: string): Promise<{ message: string }> {
    // Fetch user from the database
    const user = await this.usersService.findOneByEmail(email);

    // Fetch the most recent OTP for the user
    const verificationCode = await this.repository.findOne({
      where: { user: { id: user.id }, used: false },
      order: { createdAt: 'DESC' }, // Fetch latest OTP
    });

    if (!verificationCode || verificationCode.otp !== otp) {
      throw new BadRequestException('Invalid verification code');
    }

    // Ensure OTP has not expired (5-minute limit)
    const FIVE_MINUTES = 5 * 60 * 1000;
    const now = Date.now();
    const otpCreatedAt = new Date(verificationCode.createdAt).getTime();

    if (now - otpCreatedAt > FIVE_MINUTES) {
      throw new BadRequestException('OTP has expired');
    }

    // Mark OTP as used
    verificationCode.used = true;
    await this.repository.save(verificationCode);

    // Update user's email verification status
    await this.usersService.verifyEmail(user.id, user.email);

    // Send welcome/verification email
    await this.emailQueueService.addEmailToQueue(
      user.email,
      'Verify Your Email',
      'welcome',
      { email: user.email },
    );

    return { message: 'Email successfully verified' };
  }
}
