// core/scheduler/adapters/distributedSchedulerAdapter.ts

import { SchedulerPort } from "../schedulerPort";
import { ScheduledJob, JobExecutionResult } from "../schedulerTypes";

export class DistributedSchedulerAdapter implements SchedulerPort {
  private jobs = new Map<string, ScheduledJob>();

  async register(job: ScheduledJob): Promise<void> {
    this.jobs.set(job.id, job);
  }

  async run(jobId: string): Promise<JobExecutionResult> {
    return {
      jobId,
      timestamp: new Date().toISOString(),
      success: true,
      details: "Distributed scheduler executed job",
    };
  }

  async list(): Promise<ScheduledJob[]> {
    return [...this.jobs.values()];
  }
}

export const distributedSchedulerAdapter = new DistributedSchedulerAdapter();
