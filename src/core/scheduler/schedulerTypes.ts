// core/scheduler/schedulerTypes.ts

export type ScheduledJob = {
  id: string;
  name: string;
  cron: string;
  payload?: Record<string, unknown>;
  enabled: boolean;
  createdAt: string;
};

export type JobExecutionResult = {
  jobId: string;
  timestamp: string;
  success: boolean;
  details?: string;
};
