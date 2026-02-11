export class TraceContext {
  constructor(
    public traceId: string,
    public spanId: string | null = null
  ) {}

  child(spanId: string): TraceContext {
    return new TraceContext(this.traceId, spanId);
  }
}
