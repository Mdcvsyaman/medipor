// core/metrics/metricsEngine.ts

import { MetricsPort } from "./metricsPort";
import { MetricRecord } from "./metricsTypes";

export class MetricsEngine {
  private adapter: MetricsPort;

  constructor(adapter: MetricsPort) {
    this.adapter = adapter;
  }

  async inc(name: string, labels?: Record<string, string>): Promise<void> {
    return this.adapter.increment(name, labels);
  }

  async gauge(name: string, value: number, labels?: Record<string, string>): Promise<void> {
    return this.adapter.gauge(name, value, labels);
  }

  async hist(name: string, value: number, labels?: Record<string, string>): Promise<void> {
    return this.adapter.histogram(name, value, labels);
  }

  async all(): Promise<MetricRecord[]> {
    return this.adapter.getAll();
  }
}
