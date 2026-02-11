// core/observability2/events.ts

import { UnifiedEvent } from "./types";
import { observabilityState } from "./state";

export function addEvent(event: UnifiedEvent) {
  observabilityState.events.push(event);
}
