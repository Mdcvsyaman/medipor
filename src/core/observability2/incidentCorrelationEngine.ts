// core/observability2/incidentCorrelationEngine.ts

import { UnifiedEvent } from "./types";

export type CorrelatedGroup = {
  correlationId: string;
  events: UnifiedEvent[];
  rootCause: UnifiedEvent | null;
  servicesInvolved: string[];
  severityScore: number;
};

export class IncidentCorrelationEngine {
  correlate(events: UnifiedEvent[]): CorrelatedGroup[] {
    const groups = new Map<string, UnifiedEvent[]>();

    for (const evt of events) {
      const key = evt.correlationId ?? `uncorr-${evt.id}`;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key)!.push(evt);
    }

    const result: CorrelatedGroup[] = [];

    for (const [correlationId, evts] of groups.entries()) {
      const sorted = evts.sort((a, b) => a.timestamp.localeCompare(b.timestamp));

      const root =
        sorted.find((e) => e.severity === "critical") ??
        sorted.find((e) => e.severity === "error") ??
        sorted[0];

      const services = [...new Set(sorted.map((e) => e.service))];

      const severityScore = sorted.reduce((acc, e) => {
        switch (e.severity) {
          case "critical":
            return acc + 4;
          case "error":
            return acc + 3;
          case "warn":
            return acc + 2;
          default:
            return acc + 1;
        }
      }, 0);

      result.push({
        correlationId,
        events: sorted,
        rootCause: root,
        servicesInvolved: services,
        severityScore,
      });
    }

    return result.sort((a, b) => b.severityScore - a.severityScore);
  }
}

export const incidentCorrelationEngine = new IncidentCorrelationEngine();
