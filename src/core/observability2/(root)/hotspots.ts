// core/observability2/hotspots.ts

import { UnifiedEvent } from "./types";

export function detectHotspots(events: UnifiedEvent[]) {
  const counts = new Map<string, number>();

  for (const evt of events) {
    const key = `${evt.service}:${evt.severity}`;
    counts.set(key, (counts.get(key) || 0) + 1);
  }

  return [...counts.entries()]
    .map(([key, count]) => ({ key, count }))
    .sort((a, b) => b.count - a.count);
}
