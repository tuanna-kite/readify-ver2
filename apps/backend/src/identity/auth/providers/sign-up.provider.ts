import {
  ConflictException,
  forwardRef,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { SignUpDto } from '../dto/sign-up.dto';
import { UsersService } from '../../users/providers/users.service';
import User from '../../users/user.entity';
import { EmailVerificationProvider } from './email-verification.provider';

@Injectable()
export class SignUpProvider {
  constructor(
    @Inject(forwardRef(() => UsersService))
    private readonly usersService: UsersService,
    private readonly emailVerificationProvider: EmailVerificationProvider,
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
    let existingUser: User | null = null;

    try {
      existingUser = await this.usersService.findOneByEmail(signUpDto.email);
    } catch (err) {
      if (err instanceof NotFoundException) {
        return await this.registerNewUser(signUpDto);
      }
      throw err;
    }

    return await this.handleExistingUser(existingUser);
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

    await this.emailVerificationProvider.sendEmailVerification(user);

    return user;
  }

  /**
   * Registers a new user and sends a verification email.
   * @param {SignUpDto} signUpDto - User registration data.
   * @returns {Promise<User>}
   */
  private async registerNewUser(signUpDto: SignUpDto): Promise<User> {
    const user = await this.usersService.createUser(signUpDto);

    await this.emailVerificationProvider.sendEmailVerification(user);

    return user;
  }
}
