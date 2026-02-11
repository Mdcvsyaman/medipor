// core/scheduler/adapters/mockSchedulerAdapter.ts

import { SchedulerPort } from "../schedulerPort";
import { ScheduledJob, JobExecutionResult } from "../schedulerTypes";

export class MockSchedulerAdapter implements SchedulerPort {
  private jobs = new Map<string, ScheduledJob>();

  async register(job: ScheduledJob): Promise<void> {
    this.jobs.set(job.id, job);
  }

  async run(jobId: string): Promise<JobExecutionResult> {
    return {
      jobId,
      timestamp: new Date().toISOString(),
      success: true,
      details: "Mock job executed",
    };
  }

  async list(): Promise<ScheduledJob[]> {
    return [...this.jobs.values()];
  }
}

export const mockSchedulerAdapter = new MockSchedulerAdapter();
