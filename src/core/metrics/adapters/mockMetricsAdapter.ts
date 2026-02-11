// core/metrics/adapters/mockMetricsAdapter.ts

import { MetricsPort } from "../metricsPort";
import { MetricRecord } from "../metricsTypes";

export class MockMetricsAdapter implements MetricsPort {
  private metrics: MetricRecord[] = [];

  async increment(name: string): Promise<void> {
    this.metrics.push({
      name,
      type: "counter",
      value: 1,
      timestamp: new Date().toISOString(),
    });
  }

  async gauge(name: string, value: number): Promise<void> {
    this.metrics.push({
      name,
      type: "gauge",
      value,
      timestamp: new Date().toISOString(),
    });
  }

  async histogram(name: string, value: number): Promise<void> {
    this.metrics.push({
      name,
      type: "histogram",
      value,
      timestamp: new Date().toISOString(),
    });
  }

  async getAll(): Promise<MetricRecord[]> {
    return this.metrics;
  }
}

export const mockMetricsAdapter = new MockMetricsAdapter();
