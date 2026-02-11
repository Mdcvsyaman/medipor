// core/metrics/adapters/prometheusMetricsAdapter.ts

import { MetricsPort } from "../metricsPort";
import { MetricRecord } from "../metricsTypes";

export class PrometheusMetricsAdapter implements MetricsPort {
  private metrics: MetricRecord[] = [];

  async increment(name: string, labels?: Record<string, string>): Promise<void> {
    this.metrics.push({
      name,
      type: "counter",
      value: 1,
      labels,
      timestamp: new Date().toISOString(),
    });
  }

  async gauge(name: string, value: number, labels?: Record<string, string>): Promise<void> {
    this.metrics.push({
      name,
      type: "gauge",
      value,
      labels,
      timestamp: new Date().toISOString(),
    });
  }

  async histogram(name: string, value: number, labels?: Record<string, string>): Promise<void> {
    this.metrics.push({
      name,
      type: "histogram",
      value,
      labels,
      timestamp: new Date().toISOString(),
    });
  }

  async getAll(): Promise<MetricRecord[]> {
    return this.metrics;
  }
}

export const prometheusMetricsAdapter = new PrometheusMetricsAdapter();
