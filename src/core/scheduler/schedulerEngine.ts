// core/scheduler/schedulerEngine.ts

import { SchedulerPort } from "./schedulerPort";
import { ScheduledJob, JobExecutionResult } from "./schedulerTypes";

export class SchedulerEngine {
  private adapter: SchedulerPort;

  constructor(adapter: SchedulerPort) {
    this.adapter = adapter;
  }

  async registerJob(job: Omit<ScheduledJob, "id" | "createdAt">): Promise<ScheduledJob> {
    const newJob: ScheduledJob = {
      ...job,
      id: `job-${Math.random().toString(36).slice(2, 10)}`,
      createdAt: new Date().toISOString(),
    };

    await this.adapter.register(newJob);
    return newJob;
  }

  async runJob(jobId: string): Promise<JobExecutionResult> {
    return this.adapter.run(jobId);
  }

  async listJobs(): Promise<ScheduledJob[]> {
    return this.adapter.list();
  }
}
