// core/observability2/incidents.ts

import { Incident } from "./types";
import { observabilityState } from "./state";

export function addIncident(incident: Incident) {
  observabilityState.incidents.push(incident);
}
