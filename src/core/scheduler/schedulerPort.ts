// core/scheduler/schedulerPort.ts

import { ScheduledJob, JobExecutionResult } from "./schedulerTypes";

export interface SchedulerPort {
  register(job: ScheduledJob): Promise<void>;
  run(jobId: string): Promise<JobExecutionResult>;
  list(): Promise<ScheduledJob[]>;
}
