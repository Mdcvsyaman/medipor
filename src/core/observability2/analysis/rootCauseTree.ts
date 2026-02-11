// core/observability2/analysis/rootCauseTree.ts

import { UnifiedEvent } from "../types";

export type RootCauseNode = {
  id: string;
  label: string;
  severity: string;
  children: RootCauseNode[];
};

export function buildRootCauseTree(events: UnifiedEvent[]): RootCauseNode {
  const root =
    events.find((e) => e.severity === "critical") ??
    events.find((e) => e.severity === "error") ??
    events[0];

  const children = events
    .filter((e) => e.id !== root.id)
    .map((e) => ({
      id: e.id,
      label: `${e.service} — ${e.message}`,
      severity: e.severity,
      children: [],
    }));

  return {
    id: root.id,
    label: `${root.service} — ${root.message}`,
    severity: root.severity,
    children,
  };
}
