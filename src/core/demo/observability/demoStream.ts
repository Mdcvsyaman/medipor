// core/demo/observability/demoStream.ts

import { UnifiedEvent } from "../../observability2/types";
import { generateDemoEvents } from "./demoEventGenerator";

export function createDemoEventStream(intervalMs = 1000, onEvent: (e: UnifiedEvent) => void) {
  const timer = setInterval(() => {
    const events = generateDemoEvents(1);
    onEvent(events[0]);
  }, intervalMs);

  return () => clearInterval(timer);
}
