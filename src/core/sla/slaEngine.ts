// src/core/sla/slaEngine.ts
import type { SlaPort } from "./slaPort";

export interface SlaConfig {
  id: string;
  deadlineMs: number;
  startedAt: number;
}

export class SlaEngine {
  private active: Record<string, SlaConfig> = {};
  private timer: ReturnType<typeof setInterval> | null = null;

  constructor(private port: SlaPort, private tickMs = 1000) {}

  start(id: string, deadlineMs: number): void {
    this.active[id] = {
      id,
      deadlineMs,
      startedAt: Date.now()
    };

    if (!this.timer) {
      this.timer = setInterval(() => this.tick(), this.tickMs);
    }
  }

  private tick(): void {
    const now = Date.now();

    Object.values(this.active).forEach(cfg => {
      const elapsed = now - cfg.startedAt;
      const remaining = cfg.deadlineMs - elapsed;

      this.port.onSlaTick(cfg.id, remaining);

      if (remaining <= 0) {
        this.port.onSlaBreached(cfg.id);
        delete this.active[cfg.id];
      }
    });

    if (Object.keys(this.active).length === 0 && this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }
}
