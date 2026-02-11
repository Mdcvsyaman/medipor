// core/drip/dripScheduler.ts

import { DripJob, DripJobContext } from "./dripTypes";

function intervalToMs(interval: DripJob["interval"]): number {
  switch (interval.type) {
    case "seconds":
      return interval.value * 1000;
    case "minutes":
      return interval.value * 60 * 1000;
    case "hours":
      return interval.value * 60 * 60 * 1000;
  }
}

export class DripScheduler {
  private timers = new Map<string, NodeJS.Timeout>();

  start(job: DripJob) {
    const ms = intervalToMs(job.interval);

    const ctx: DripJobContext = {
      attempt: 0,
      lastRunAt: undefined,
      metadata: {},
    };

    const run = async () => {
      ctx.attempt++;

      try {
        await job.handler(ctx);
        ctx.lastRunAt = new Date().toISOString();
        ctx.attempt = 0;
      } catch (err) {
        if (ctx.attempt <= (job.maxRetries ?? 3)) {
          const backoff = job.backoffMs ?? 1000;
          setTimeout(run, backoff);
          return;
        }
        console.error(`Drip job failed permanently: ${job.id}`, err);
      }
    };

    const timer = setInterval(run, ms);
    this.timers.set(job.id, timer);
  }

  stop(jobId: string) {
    const timer = this.timers.get(jobId);
    if (timer) {
      clearInterval(timer);
      this.timers.delete(jobId);
    }
  }

  stopAll() {
    for (const timer of this.timers.values()) {
      clearInterval(timer);
    }
    this.timers.clear();
  }
}
