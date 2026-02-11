// core/observability2/analysis/anomalyDetector.ts

import { MetricPoint } from "../types";

export type Anomaly = {
  timestamp: string;
  metric: string;
  service: string;
  value: number;
  zScore: number;
};

export function detectAnomalies(points: MetricPoint[], threshold = 3): Anomaly[] {
  if (points.length < 5) return [];

  const values = points.map((p) => p.value);
  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  const variance =
    values.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / values.length;
  const std = Math.sqrt(variance);

  return points
    .map((p) => {
      const z = std === 0 ? 0 : (p.value - mean) / std;
      return { point: p, z };
    })
    .filter((x) => Math.abs(x.z) >= threshold)
    .map((x) => ({
      timestamp: x.point.timestamp,
      metric: x.point.metric,
      service: x.point.service,
      value: x.point.value,
      zScore: x.z,
    }));
}
