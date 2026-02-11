// core/metrics/metricsPort.ts

import { MetricRecord, MetricType } from "./metricsTypes";

export interface MetricsPort {
  increment(name: string, labels?: Record<string, string>): Promise<void>;
  gauge(name: string, value: number, labels?: Record<string, string>): Promise<void>;
  histogram(name: string, value: number, labels?: Record<string, string>): Promise<void>;
  getAll(): Promise<MetricRecord[]>;
}
