// core/observability2/analysis/latencyMatrix.ts

import { MetricPoint } from "../types";

export type LatencyMatrix = {
  [service: string]: {
    avg: number;
    p95: number;
    p99: number;
  };
};

export function buildLatencyMatrix(points: MetricPoint[]): LatencyMatrix {
  const groups = new Map<string, number[]>();

  for (const p of points) {
    if (!groups.has(p.service)) groups.set(p.service, []);
    groups.get(p.service)!.push(p.value);
  }

  const matrix: LatencyMatrix = {};

  for (const [service, values] of groups.entries()) {
    const sorted = [...values].sort((a, b) => a - b);
    const avg = values.reduce((a, b) => a + b, 0) / values.length;
    const p95 = sorted[Math.floor(sorted.length * 0.95)] ?? sorted[sorted.length - 1];
    const p99 = sorted[Math.floor(sorted.length * 0.99)] ?? sorted[sorted.length - 1];

    matrix[service] = { avg, p95, p99 };
  }

  return matrix;
}
