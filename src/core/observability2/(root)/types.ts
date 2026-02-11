// core/observability2/types.ts

export type Severity = "info" | "warn" | "error" | "critical";

export type UnifiedEvent = {
  id: string;
  service: string;
  type: string;
  severity: Severity;
  timestamp: string;
  message: string;
  correlationId?: string;
  metadata?: Record<string, unknown>;
};

export type MetricPoint = {
  timestamp: string;
  value: number;
  service: string;
  metric: string;
};

export type LogEntry = {
  id: string;
  service: string;
  level: Severity;
  message: string;
  timestamp: string;
};

export type Incident = {
  id: string;
  service: string;
  severity: Severity;
  description: string;
  timestamp: string;
  metadata?: Record<string, unknown>;
};

export type ServiceNode = {
  id: string;
  label: string;
};

export type ServiceEdge = {
  from: string;
  to: string;
};
