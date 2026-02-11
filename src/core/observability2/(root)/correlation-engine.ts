// core/observability2/correlation-engine.ts

import { UnifiedEvent } from "./types";

export function correlateEvents(events: UnifiedEvent[]) {
  const groups = new Map<string, UnifiedEvent[]>();

  for (const evt of events) {
    const key = evt.correlationId ?? `uncorr-${evt.id}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(evt);
  }

  return [...groups.entries()].map(([correlationId, evts]) => ({
    correlationId,
    events: evts.sort((a, b) => a.timestamp.localeCompare(b.timestamp)),
  }));
}
