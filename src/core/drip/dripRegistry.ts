// core/drip/dripRegistry.ts

import { DripJob, DripJobId } from "./dripTypes";

export class DripRegistry {
  private jobs = new Map<DripJobId, DripJob>();

  register(job: DripJob) {
    if (this.jobs.has(job.id)) {
      throw new Error(`Drip job already registered: ${job.id}`);
    }
    this.jobs.set(job.id, job);
  }

  getJobs(): DripJob[] {
    return Array.from(this.jobs.values());
  }

  getJob(id: DripJobId): DripJob | undefined {
    return this.jobs.get(id);
  }
}
