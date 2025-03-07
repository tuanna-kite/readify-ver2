import { Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bull';
import { Queue } from 'bull';

@Injectable()
export class EmailQueueService {
  constructor(@InjectQueue('email-queue') private readonly emailQueue: Queue) {}

  async addEmailToQueue(
    to: string,
    subject: string,
    template: string,
    context: Record<string, any>,
  ) {
    await this.emailQueue.add(
      'send-email',
      { to, subject, template, context },
      { attempts: 3, removeOnComplete: true },
    );
  }
}
