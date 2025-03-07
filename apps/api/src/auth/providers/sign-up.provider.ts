import {
  ConflictException,
  forwardRef,
  Inject,
  Injectable,
} from '@nestjs/common';
import { SignUpDto } from '../dto/sign-up.dto';
import { UsersService } from '../../users/providers/users.service';

@Injectable()
export class SignUpProvider {
  constructor(
    @Inject(forwardRef(() => UsersService))
    private readonly usersService: UsersService,
  ) {}

  /**
   *    - Check Existed Email
   *    - If existed and email verified - [OK]
   *        - Return Error
   *    - If existed and email not verified
   *        - Send Verification Link via Email
   *    - If not
   *        - Create new account with email not verified
   *        - Send Verification Link via Email
   *        - User click to link to verify
   *        - Go Home and Send Welcome Email
   *
   * @param signUpDto
   */
  async signUp(signUpDto: SignUpDto) {
    const existedUser = await this.usersService.findOneByEmail(signUpDto.email);

    // If existed and email verified, throw ConflictException
    if (existedUser && existedUser.emailVerified) {
      throw new ConflictException('User already exists');
    }

    // If existed and email not verified, Send Verification Link via Email

    /**
     * - If not
     *    - Create new account with email not verified
     *    - Send Verification Link via Email
     *    - User click to link to verify
     */
  }
}
