import { Controller, Get, Post } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Post('enqueue-job')
  async enqueueJob() {
    return {
      message: 'Job queued successfully',
    };
  }
}
