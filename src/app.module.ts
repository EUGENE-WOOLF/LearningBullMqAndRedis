import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { connect } from 'http2';
import { BullModule } from '@nestjs/bullmq';
import { BulltestModule } from './bulltest/bulltest.module';

@Module({
  imports: [
    BullModule.forRoot({
      connection: {
        host: 'localhost',
        port: 6379,
      },
      defaultJobOptions: {
        attempts: 3,
        removeOnComplete: 1000,
        removeOnFail: 1000,
        backoff: 2000, //the job wait is atleast 2 seconds before retrying
      },
    }),
    BullModule.registerQueue({ name: 'test-queue' }, { name: 'email-queue' }),
    BulltestModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
