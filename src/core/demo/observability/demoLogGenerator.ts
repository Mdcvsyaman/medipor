// core/demo/observability/demoLogGenerator.ts

import { LogEntry } from "../../observability2/types";

export function generateDemoLogs(service: string, count: number): LogEntry[] {
  const levels = ["info", "warn", "error"];
  const logs: LogEntry[] = [];

  for (let i = 0; i < count; i++) {
    logs.push({
      id: `log-${Date.now()}-${i}`,
      service,
      level: levels[Math.floor(Math.random() * levels.length)],
      message: `Log entry ${i} for ${service}`,
      timestamp: new Date().toISOString(),
    });
  }

  return logs;
}
