import { Module } from '@nestjs/common';
import { BulltestController } from './bulltest.controller';
import { BullModule } from '@nestjs/bullmq';
import { EmailProcessor } from './email.worker';

@Module({
  imports: [BullModule.registerQueue({ name: 'email-queue' })],
  controllers: [BulltestController],
  providers: [EmailProcessor],
})
export class BulltestModule {}
