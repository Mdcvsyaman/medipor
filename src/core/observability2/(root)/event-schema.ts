// core/observability2/event-schema.ts

export const EVENT_TYPES = {
  SYSTEM: "system.event",
  METRIC: "metric.point",
  LOG: "log.entry",
  INCIDENT: "incident.event",
} as const;
