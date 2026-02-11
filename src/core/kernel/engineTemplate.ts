export class EngineTemplate {
  constructor(
    private telemetry,
    private events
  ) {}

  log(level: "info" | "error", event: string, data?: unknown) {
    this.telemetry.log(level, event, data);
  }

  metric(name: string, value: number) {
    this.telemetry.metric(name, value);
  }

  event(name: string, payload?: unknown) {
    this.events.emit(name, payload);
  }

  error(code: string, message: string, details?: unknown) {
    return { code, message, details };
  }
}
