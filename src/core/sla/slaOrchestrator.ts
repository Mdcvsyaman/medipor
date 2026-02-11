// src/core/sla/slaOrchestrator.ts
import { SlaEngine } from "./slaEngine";
import type { SlaPort } from "./slaPort";

export class SlaOrchestrator {
  private engine: SlaEngine;

  constructor(port: SlaPort) {
    this.engine = new SlaEngine(port);
  }

  startAppointment(id: string, deadlineMs: number): void {
    this.engine.start(id, deadlineMs);
  }
}
