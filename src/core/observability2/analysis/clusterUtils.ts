// core/observability2/analysis/clusterUtils.ts

import { UnifiedEvent } from "../types";

export function clusterByService(events: UnifiedEvent[]) {
  const clusters = new Map<string, UnifiedEvent[]>();

  for (const evt of events) {
    if (!clusters.has(evt.service)) clusters.set(evt.service, []);
    clusters.get(evt.service)!.push(evt);
  }

  return [...clusters.entries()].map(([service, evts]) => ({
    service,
    events: evts,
  }));
}

export function clusterByCorrelation(events: UnifiedEvent[]) {
  const clusters = new Map<string, UnifiedEvent[]>();

  for (const evt of events) {
    const key = evt.correlationId ?? `uncorr-${evt.id}`;
    if (!clusters.has(key)) clusters.set(key, []);
    clusters.get(key)!.push(evt);
  }

  return [...clusters.entries()].map(([corr, evts]) => ({
    correlationId: corr,
    events: evts,
  }));
}
