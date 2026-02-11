// src/core/sla/mockSlaAdapter.ts
import type { SlaPort } from "./slaPort";

export const mockSlaAdapter: SlaPort = {
  onSlaTick(id, remainingMs) {
    console.log("[SLA TICK]", id, remainingMs);
  },
  onSlaBreached(id) {
    console.log("[SLA BREACHED]", id);
  }
};
