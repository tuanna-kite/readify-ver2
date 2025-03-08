import {
  ConflictException,
  forwardRef,
  Inject,
  Injectable,
} from '@nestjs/common';
import { SignUpDto } from '../dto/sign-up.dto';
import { UsersService } from '../../users/providers/users.service';
import { EmailQueueService } from '../../email/queue/email-queue.service';
import User from '../../users/user.entity';

@Injectable()
export class SignUpProvider {
  constructor(
    @Inject(forwardRef(() => UsersService))
    private readonly usersService: UsersService,
    private readonly emailQueueService: EmailQueueService,
  ) {}

  /**
   * Handles the user sign-up process.
   * Flow:
   * - Check if user exists:
   *     - If exists & verified: Throw ConflictException.
   *     - If exists but not verified: Resend verification email.
   *     - If not exists: Create a new account & send verification email.
   * @param {SignUpDto} signUpDto - User registration data.
   */
  async signUp(signUpDto: SignUpDto) {
    const existingUser = await this.usersService.findOneByEmail(
      signUpDto.email,
    );

    if (existingUser) {
      return this.handleExistingUser(existingUser);
    }

    return this.registerNewUser(signUpDto);
  }

  /**
   * Handles existing users:
   * - If already verified, throw ConflictException.
   * - If not verified, resend the verification email.
   * @param {User} user - Existing user instance.
   * @returns {Promise<User>}
   */
  private async handleExistingUser(user: User): Promise<User> {
    if (user.emailVerified) {
      throw new ConflictException('User already exists');
    }

    await this.emailQueueService.addEmailToQueue(
      user.email,
      'Verification Email',
      'email-verification',
      { email: user.email },
    );

    return user;
  }

  /**
   * Registers a new user and sends a verification email.
   * @param {SignUpDto} signUpDto - User registration data.
   * @returns {Promise<User>}
   */
  private async registerNewUser(signUpDto: SignUpDto): Promise<User> {
    const newUser = await this.usersService.createUser(signUpDto);

    await this.emailQueueService.addEmailToQueue(
      newUser.email,
      'Verification Email',
      'email-verification',
      { email: newUser.email },
    );

    return newUser;
  }
}
