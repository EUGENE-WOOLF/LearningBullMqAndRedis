import { InjectQueue } from '@nestjs/bullmq';
import { Controller, Post } from '@nestjs/common';
import { Queue } from 'bullmq';

@Controller('bulltest')
export class BulltestController {
  constructor(@InjectQueue('email-queue') private readonly emailQueue: Queue) {}

  @Post('send-email')
  async sendEmailJob() {
    await this.emailQueue.add('send-email', {
      title: 'test email',
      body: 'this is a test email body',
    });
    return { message: 'Email job added to the queue' };
  }
}
