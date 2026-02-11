export class MockTelemetryAdapter {
  log(level: string, event: string, data?: unknown) {
    console.log(`[telemetry:${level}]`, event, data);
  }

  metric(name: string, value: number) {
    console.log(`[metric]`, name, value);
  }
}
