// core/observability2/unifiedEventNormalizer.ts

import { UnifiedEvent, Severity } from "./types";

export type RawEvent =
  | {
      source: "log";
      id: string;
      service: string;
      level: Severity;
      message: string;
      timestamp: string;
      metadata?: Record<string, unknown>;
    }
  | {
      source: "metric";
      id: string;
      service: string;
      metric: string;
      value: number;
      timestamp: string;
      metadata?: Record<string, unknown>;
    }
  | {
      source: "system";
      id: string;
      service: string;
      type: string;
      severity: Severity;
      message: string;
      timestamp: string;
      metadata?: Record<string, unknown>;
    }
  | {
      source: "external";
      payload: Record<string, unknown>;
    };

export class UnifiedEventNormalizer {
  normalize(raw: RawEvent): UnifiedEvent | null {
    if (raw.source === "log") {
      return {
        id: raw.id,
        service: raw.service,
        type: "log.entry",
        severity: raw.level,
        timestamp: raw.timestamp,
        message: raw.message,
        metadata: raw.metadata,
      };
    }

    if (raw.source === "metric") {
      return {
        id: raw.id,
        service: raw.service,
        type: "metric.point",
        severity: "info",
        timestamp: raw.timestamp,
        message: `${raw.metric}=${raw.value}`,
        metadata: {
          metric: raw.metric,
          value: raw.value,
          ...raw.metadata,
        },
      };
    }

    if (raw.source === "system") {
      return {
        id: raw.id,
        service: raw.service,
        type: raw.type,
        severity: raw.severity,
        timestamp: raw.timestamp,
        message: raw.message,
        metadata: raw.metadata,
      };
    }

    if (raw.source === "external") {
      const payload = raw.payload;

      return {
        id: (payload["id"] as string) ?? `ext-${Date.now()}`,
        service: (payload["service"] as string) ?? "external",
        type: (payload["type"] as string) ?? "external.event",
        severity: (payload["severity"] as Severity) ?? "info",
        timestamp:
          (payload["timestamp"] as string) ?? new Date().toISOString(),
        message: (payload["message"] as string) ?? "External event",
        metadata: payload,
      };
    }

    return null;
  }

  normalizeMany(rawEvents: RawEvent[]): UnifiedEvent[] {
    return rawEvents
      .map((r) => this.normalize(r))
      .filter((e): e is UnifiedEvent => e !== null);
  }
}

export const unifiedEventNormalizer = new UnifiedEventNormalizer();
