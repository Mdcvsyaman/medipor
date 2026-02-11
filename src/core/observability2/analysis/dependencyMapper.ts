// core/observability2/analysis/dependencyMapper.ts

import { UnifiedEvent, ServiceEdge } from "../types";

export function inferDependencies(events: UnifiedEvent[]): ServiceEdge[] {
  const edges = new Set<string>();

  for (const evt of events) {
    const meta = evt.metadata;
    if (!meta) continue;

    const upstream = meta["upstream_service"];
    if (typeof upstream === "string") {
      edges.add(`${upstream}->${evt.service}`);
    }
  }

  return [...edges].map((e) => {
    const [from, to] = e.split("->");
    return { from, to };
  });
}
