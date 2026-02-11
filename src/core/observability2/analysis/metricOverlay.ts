// core/observability2/analysis/metricOverlay.ts

import { UnifiedEvent, MetricPoint } from "../types";

export type EventWithMetrics = UnifiedEvent & {
  metrics: MetricPoint[];
};

export function overlayMetrics(
  events: UnifiedEvent[],
  metrics: MetricPoint[],
  windowMs = 5000
): EventWithMetrics[] {
  return events.map((evt) => {
    const t = new Date(evt.timestamp).getTime();

    const related = metrics.filter((m) => {
      const mt = new Date(m.timestamp).getTime();
      return Math.abs(mt - t) <= windowMs;
    });

    return { ...evt, metrics: related };
  });
}
