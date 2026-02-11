// core/demo/observability/demoIncidentGenerator.ts

import { Incident } from "../../observability2/types";

export function generateDemoIncidents(count: number): Incident[] {
  const incidents: Incident[] = [];
  const services = ["auth", "billing", "patient", "doctor", "gateway"];

  for (let i = 0; i < count; i++) {
    const service = services[Math.floor(Math.random() * services.length)];

    incidents.push({
      id: `inc-${Date.now()}-${i}`,
      service,
      severity: Math.random() > 0.7 ? "critical" : "warning",
      description: `Simulated incident on ${service}`,
      timestamp: new Date().toISOString(),
      metadata: {
        errorRate: Math.random(),
        latency: Math.floor(Math.random() * 500),
      },
    });
  }

  return incidents;
}
