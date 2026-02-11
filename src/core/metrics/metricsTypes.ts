// core/metrics/metricsTypes.ts

export type MetricType = "counter" | "gauge" | "histogram";

export type MetricRecord = {
  name: string;
  type: MetricType;
  value: number;
  labels?: Record<string, string>;
  timestamp: string;
};
