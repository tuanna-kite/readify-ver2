import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import JwtConfig from '../../configs/jwt.config';
import { ConfigType } from '@nestjs/config';
import { IActiveUser } from '../interfaces/active-user.interface';
import { UsersService } from '../../users/providers/users.service';
import { IAuthToken } from '../interfaces/auth-tokens.interface';
import { GenerateTokensProvider } from './generate-tokens.provider';

@Injectable()
export class EmailVerificationProvider {
  constructor(
    private readonly jwtService: JwtService,
    @Inject(JwtConfig.KEY)
    private readonly jwtConfig: ConfigType<typeof JwtConfig>,
    private readonly usersService: UsersService,
    private readonly generateTokensProvider: GenerateTokensProvider,
  ) {}

  async verifyToken(token: string): Promise<IAuthToken> {
    try {
      const decoded = await this.jwtService.verifyAsync<IActiveUser>(token, {
        secret: this.jwtConfig.secret,
        issuer: this.jwtConfig.issuer,
        audience: this.jwtConfig.audience,
      });
      const { email, sub } = decoded;
      const user = await this.usersService.verifyEmail(sub, email);

      return this.generateTokensProvider.generateTokens(user);
    } catch (err) {
      console.log(err);
      throw new BadRequestException('Unable to verify token');
    }
  }
}
