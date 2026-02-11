// core/scheduler/adapters/inMemorySchedulerAdapter.ts

import { SchedulerPort } from "../schedulerPort";
import { ScheduledJob, JobExecutionResult } from "../schedulerTypes";

export class InMemorySchedulerAdapter implements SchedulerPort {
  private jobs = new Map<string, ScheduledJob>();

  async register(job: ScheduledJob): Promise<void> {
    this.jobs.set(job.id, job);
  }

  async run(jobId: string): Promise<JobExecutionResult> {
    const job = this.jobs.get(jobId);
    if (!job) {
      return {
        jobId,
        timestamp: new Date().toISOString(),
        success: false,
        details: "Job not found",
      };
    }

    return {
      jobId,
      timestamp: new Date().toISOString(),
      success: true,
      details: `Executed job: ${job.name}`,
    };
  }

  async list(): Promise<ScheduledJob[]> {
    return [...this.jobs.values()];
  }
}

export const inMemorySchedulerAdapter = new InMemorySchedulerAdapter();
