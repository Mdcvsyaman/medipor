// src/core/sla/slaPort.ts
export interface SlaPort {
  onSlaTick(id: string, remainingMs: number): void;
  onSlaBreached(id: string): void;
}
