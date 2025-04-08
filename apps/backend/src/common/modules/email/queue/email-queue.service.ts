import { Inject, Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bull';
import { Queue } from 'bull';
import User from '../../../../identity/users/user.entity';
import { JwtService } from '@nestjs/jwt';
import JwtConfig from '../../../../configs/jwt.config';
import { ConfigType } from '@nestjs/config';
import AppConfig from '../../../../configs/app.config';

@Injectable()
export class EmailQueueService {
  constructor(
    @InjectQueue('email-queue')
    private readonly emailQueue: Queue,
    private readonly jwtService: JwtService,
    @Inject(JwtConfig.KEY)
    private readonly jwtConfig: ConfigType<typeof JwtConfig>,
    @Inject(AppConfig.KEY)
    private readonly appConfig: ConfigType<typeof AppConfig>,
  ) {}

  async addEmailToQueue<T = any>(
    to: string,
    subject: string,
    template: string,
    context: T,
  ) {
    await this.emailQueue.add(
      'send-email',
      { to, subject, template, context },
      { attempts: 3, removeOnComplete: true },
    );
  }

  async sendEmailVerification(user: User) {
    const token = await this.jwtService.signAsync(
      {
        email: user.email,
        sub: user.id,
      },
      {
        audience: this.jwtConfig.audience,
        issuer: this.jwtConfig.issuer,
        secret: this.jwtConfig.secret,
        expiresIn: 24 * 60 * 60,
      },
    );

    return this.addEmailToQueue<{ email: string; verificationLink: string }>(
      user.email,
      'Verification Email',
      'email-verification',
      {
        email: user.email,
        verificationLink: `${this.appConfig.FrontendUrl}/auth/verification?token=${token}`,
      },
    );
  }

  sendOtp(user: User, code: string) {
    return this.addEmailToQueue<{ email: string; code: string }>(
      user.email,
      'Verification Email',
      'email-otp',
      {
        code,
        email: user.email,
      },
    );
  }
}
