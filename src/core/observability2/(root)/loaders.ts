// core/observability2/loaders.ts

import { observabilityState } from "./state";

export function loadEvents() {
  return observabilityState.events;
}

export function loadMetrics() {
  return observabilityState.metrics;
}

export function loadIncidents() {
  return observabilityState.incidents;
}
