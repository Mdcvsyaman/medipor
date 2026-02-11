// core/observability2/demo-data.ts

import { UnifiedEvent } from "./types";

export function generateDemoEvents(count: number): UnifiedEvent[] {
  const services = ["auth", "billing", "patient", "doctor", "gateway"];
  const severities = ["info", "warn", "error", "critical"] as const;

  const events: UnifiedEvent[] = [];

  for (let i = 0; i < count; i++) {
    const service = services[Math.floor(Math.random() * services.length)];
    const severity = severities[Math.floor(Math.random() * severities.length)];

    events.push({
      id: `evt-${Date.now()}-${i}`,
      service,
      type: "system.event",
      severity,
      timestamp: new Date().toISOString(),
      message: `${service} emitted ${severity} event`,
      correlationId: `corr-${Math.floor(Math.random() * 5)}`,
      metadata: { latency: Math.floor(Math.random() * 500) },
    });
  }

  return events;
}
