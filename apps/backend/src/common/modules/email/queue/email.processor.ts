import { Process, Processor } from '@nestjs/bull';
import { Job } from 'bull';
import { EmailService } from '../providers/email.service';

@Processor('email-queue')
export class EmailProcessor {
  constructor(private readonly emailService: EmailService) {}

  @Process('send-email')
  async handleEmailJob(
    job: Job<{
      to: string;
      subject: string;
      template: string;
      context: Record<string, any>;
    }>,
  ) {
    const { to, subject, template, context } = job.data;
    await this.emailService.sendEmail(to, subject, template, context);
  }
}
