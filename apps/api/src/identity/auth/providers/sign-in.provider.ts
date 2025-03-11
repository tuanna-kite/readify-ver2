import {
  ForbiddenException,
  forwardRef,
  Inject,
  Injectable,
  RequestTimeoutException,
  UnauthorizedException,
} from '@nestjs/common';
import { SignInDto } from '../dto/sign-in.dto';
import { UsersService } from '../../users/providers/users.service';
import { HashingProvider } from './hashing.provider';
import { GenerateTokensProvider } from './generate-tokens.provider';
import { IAuthToken } from '../interfaces/auth-tokens.interface';
import { EmailQueueService } from '../../../common/modules/email/queue/email-queue.service';
import User from '../../users/user.entity';
import { EmailVerificationProvider } from './email-verification.provider';

@Injectable()
export class SignInProvider {
  constructor(
    @Inject(forwardRef(() => UsersService))
    private readonly usersService: UsersService,
    private readonly hashingProvider: HashingProvider,
    private readonly generateTokensProvider: GenerateTokensProvider,
    private readonly emailQueueService: EmailQueueService,
    private readonly emailVerificationProvider: EmailVerificationProvider,
  ) {}

  /**
   * Handles user authentication by verifying email and password.
   *
   * @param {SignInDto} signInDto - The user's sign-in credentials.
   * @returns {Promise<IAuthToken>} A promise that resolves to the access and refresh tokens.
   *
   * @throws {UnauthorizedException} If the email or password is incorrect.
   * @throws {RequestTimeoutException} If password comparison fails or cant query to DB.
   */
  public async signIn(signInDto: SignInDto): Promise<IAuthToken> {
    //   Find the user using email ID
    let user: User | null = null;

    try {
      user = await this.usersService.findOneByEmail(signInDto.email);
    } catch (error) {
      console.log(error);
      throw new UnauthorizedException('Invalid email or password');
    }

    if (!user.emailVerified) {
      await this.emailVerificationProvider.sendEmailVerification(user);

      throw new ForbiddenException(
        'Email not verified. A verification email has been resent.',
      );
    }

    //   Compare password to the hash
    let isEqual: boolean = false;

    try {
      isEqual = await this.hashingProvider.comparePassword(
        signInDto.password,
        user.password || '',
      );
    } catch (e) {
      throw new RequestTimeoutException(e, {
        description: 'Could not compare passwords',
      });
    }
    if (!isEqual) {
      throw new UnauthorizedException('Wrong email or password');
    }

    //   Send confirmation
    return this.generateTokensProvider.generateTokens(user);
  }
}
