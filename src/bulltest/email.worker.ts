import { OnWorkerEvent, Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';

@Processor('email-queue', { limiter: { max: 5, duration: 1000 } })
export class EmailProcessor extends WorkerHost {
  async process(job: Job) {
    const totalSteps = 5;

    for (let steps = 1; steps <= totalSteps; steps++) {
      // Simulate step processing time
      await new Promise((resolve) => setTimeout(resolve, 500));
      console.log(
        `Job ${job.id} is ${Math.round((steps / totalSteps) * 100)}% complete`,
      );
      await job.updateProgress(Math.round((steps / totalSteps) * 100));
    }
    // await new Promise((resolve) => setTimeout(resolve, 2000));
    // console.log('Processing email job:', job.id);
    // throw new Error('Simulated job failure');
  }

  @OnWorkerEvent('active')
  onAdd(job: Job) {
    console.log(`Job ${job.id} is now active!`);
  }

  @OnWorkerEvent('progress')
  onProgress(job: Job, progress: number) {
    console.log(`Job ${job.id} progress: ${progress}%`);
  }

  @OnWorkerEvent('completed')
  onComplete(job: Job, result: any) {
    console.log(`Job ${job.id} has completed!`);
  }

  @OnWorkerEvent('failed')
  onJobFailed(job: Job, error: any) {
    console.log(`(Decorator) Job ${job.id} has failed!`);
    console.log(`Attempted ${job.attemptsMade} times`);
  }
}
