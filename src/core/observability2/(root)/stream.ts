// core/observability2/stream.ts

import { UnifiedEvent } from "./types";

export function createEventStream(
  intervalMs: number,
  generator: () => UnifiedEvent,
  onEvent: (e: UnifiedEvent) => void
) {
  const timer = setInterval(() => {
    onEvent(generator());
  }, intervalMs);

  return () => clearInterval(timer);
}
