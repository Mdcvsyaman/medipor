// core/demo/observability/demoMetricGenerator.ts

import { MetricPoint } from "../../observability2/types";

export function generateDemoMetrics(service: string, count: number): MetricPoint[] {
  const points: MetricPoint[] = [];

  for (let i = 0; i < count; i++) {
    points.push({
      timestamp: new Date(Date.now() - i * 1000).toISOString(),
      value: Math.random() * 100,
      service,
      metric: "latency_ms",
    });
  }

  return points.reverse();
}
