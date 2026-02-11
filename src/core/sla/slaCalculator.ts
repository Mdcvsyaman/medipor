// src/core/sla/slaCalculator.ts
export interface SlaCalculation {
  elapsedMs: number;
  remainingMs: number;
  breached: boolean;
}

export function calculateSla(
  startedAt: number,
  deadlineMs: number,
  now: number = Date.now()
): SlaCalculation {
  const elapsedMs = now - startedAt;
  const remainingMs = deadlineMs - elapsedMs;

  return {
    elapsedMs,
    remainingMs,
    breached: remainingMs <= 0
  };
}
