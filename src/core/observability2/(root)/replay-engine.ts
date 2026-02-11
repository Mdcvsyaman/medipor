// core/observability2/replay-engine.ts

import { UnifiedEvent } from "./types";

export async function replayEvents(
  events: UnifiedEvent[],
  onEvent: (e: UnifiedEvent) => void,
  speed = 1
) {
  const sorted = [...events].sort((a, b) =>
    a.timestamp.localeCompare(b.timestamp)
  );

  for (let i = 0; i < sorted.length; i++) {
    const current = sorted[i];
    const next = sorted[i + 1];

    onEvent(current);

    if (next) {
      const diff =
        new Date(next.timestamp).getTime() -
        new Date(current.timestamp).getTime();

      await new Promise((res) => setTimeout(res, diff / speed));
    }
  }
}
