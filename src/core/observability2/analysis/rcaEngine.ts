// core/observability2/analysis/rcaEngine.ts

import { UnifiedEvent } from "../types";
import { detectAnomalies } from "./anomalyDetector";
import { clusterByCorrelation } from "./clusterUtils";

export type RCAResult = {
  correlationId: string;
  rootCause: UnifiedEvent | null;
  anomalies: any[];
};

export function runRCA(events: UnifiedEvent[]): RCAResult[] {
  const clusters = clusterByCorrelation(events);

  return clusters.map((cluster) => {
    const anomalies = detectAnomalies(
      cluster.events
        .filter((e) => typeof e.metadata?.latency === "number")
        .map((e) => ({
          timestamp: e.timestamp,
          value: e.metadata!.latency as number,
          service: e.service,
          metric: "latency_ms",
        }))
    );

    const root =
      cluster.events.find((e) => e.severity === "critical") ??
      cluster.events.find((e) => e.severity === "error") ??
      null;

    return {
      correlationId: cluster.correlationId,
      rootCause: root,
      anomalies,
    };
  });
}
