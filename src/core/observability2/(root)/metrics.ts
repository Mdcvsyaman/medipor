// core/observability2/metrics.ts

import { MetricPoint } from "./types";
import { observabilityState } from "./state";

export function addMetric(point: MetricPoint) {
  observabilityState.metrics.push(point);
}
