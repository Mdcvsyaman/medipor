// core/drip/dripEngine.ts

import { DripRegistry } from "./dripRegistry";
import { DripScheduler } from "./dripScheduler";
import { DripJob } from "./dripTypes";

export class DripEngine {
  private registry = new DripRegistry();
  private scheduler = new DripScheduler();
  private started = false;

  register(job: DripJob) {
    if (this.started) {
      throw new Error("Cannot register new drip jobs after engine start");
    }
    this.registry.register(job);
  }

  start() {
    if (this.started) return;
    this.started = true;

    const jobs = this.registry.getJobs();
    for (const job of jobs) {
      this.scheduler.start(job);
    }
  }

  stop() {
    this.scheduler.stopAll();
    this.started = false;
  }

  listJobs() {
    return this.registry.getJobs();
  }
}
