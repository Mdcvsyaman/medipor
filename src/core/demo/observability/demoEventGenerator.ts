// core/demo/observability/demoEventGenerator.ts

import { UnifiedEvent } from "../../observability2/types";

export function generateDemoEvents(count: number): UnifiedEvent[] {
  const events: UnifiedEvent[] = [];
  const services = ["auth", "billing", "patient", "doctor", "gateway"];
  const types = ["info", "warn", "error"];

  for (let i = 0; i < count; i++) {
    const service = services[Math.floor(Math.random() * services.length)];
    const type = types[Math.floor(Math.random() * types.length)];

    events.push({
      id: `evt-${Date.now()}-${i}`,
      service,
      type,
      timestamp: new Date().toISOString(),
      message: `${service} produced a ${type} event`,
      metadata: {
        latency: Math.floor(Math.random() * 500),
        correlationId: `corr-${Math.floor(Math.random() * 1000)}`,
      },
    });
  }

  return events;
}
