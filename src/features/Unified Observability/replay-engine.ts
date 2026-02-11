// src/features/observability2/replay-engine.ts
import {
  ReplayEvent,
  ReplayState,
  buildIncidentAwareReplay,
  getReplayProgress
} from "../../core/replay/replayEngine";
import type { Incident } from "../../context/IncidentAlertContext";

const BASE_EVENTS: ReplayEvent[] = [
  { id: "1", timestamp: 0, type: "AUTH", payload: "Login attempt" },
  { id: "2", timestamp: 1000, type: "AUTH", payload: "MFA challenge" },
  { id: "3", timestamp: 2000, type: "API", payload: "GET /patients/123" },
  { id: "4", timestamp: 3000, type: "DB", payload: "SELECT * FROM patients WHERE id=123" },
  { id: "5", timestamp: 4000, type: "API", payload: "200 OK" }
];

export function buildIncidentAwareState(incident: Incident | null): ReplayState {
  const events = buildIncidentAwareReplay(
    BASE_EVENTS,
    incident && { id: incident.id, service: incident.service }
  );

  return {
    events,
    cursor: 0,
    playing: false,
    speed: 1
  };
}

export { getReplayProgress };
