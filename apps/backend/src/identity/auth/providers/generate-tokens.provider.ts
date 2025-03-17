import { Inject, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigType } from '@nestjs/config';
import JwtConfig from '../../../configs/jwt.config';
import User from '../../users/user.entity';
import { IAuthToken } from '../interfaces/auth-tokens.interface';

@Injectable()
export class GenerateTokensProvider {
  constructor(
    private readonly jwtService: JwtService,

    @Inject(JwtConfig.KEY)
    private readonly jwtConfig: ConfigType<typeof JwtConfig>,
  ) {}

  public async signToken<T>(userId: string, expiresIn: number, payload?: T) {
    return await this.jwtService.signAsync(
      {
        sub: userId,
        ...payload,
      },
      {
        audience: this.jwtConfig.audience,
        issuer: this.jwtConfig.issuer,
        secret: this.jwtConfig.secret,
        expiresIn,
      },
    );
  }

  public async generateTokens(user: User): Promise<IAuthToken> {
    // Generate Access Token
    const accessToken = await this.signToken<Partial<User>>(
      user.id,
      this.jwtConfig.accessTokenTtl,
      {
        email: user.email,
      },
    );
    // Generate Refresh Token
    const refreshToken = await this.signToken(
      user.id,
      this.jwtConfig.refreshTokenTtl,
    );

    return {
      accessToken,
      refreshToken,
    };
  }
}
