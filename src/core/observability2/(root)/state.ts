// core/observability2/state.ts

import { UnifiedEvent, MetricPoint, LogEntry, Incident } from "./types";

export type ObservabilityState = {
  events: UnifiedEvent[];
  metrics: MetricPoint[];
  logs: LogEntry[];
  incidents: Incident[];
};

export const observabilityState: ObservabilityState = {
  events: [],
  metrics: [],
  logs: [],
  incidents: [],
};
