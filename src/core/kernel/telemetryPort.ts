export interface TelemetryPort {
  log(level: "info" | "error", event: string, data?: unknown): void;
  metric(name: string, value: number): void;
}
