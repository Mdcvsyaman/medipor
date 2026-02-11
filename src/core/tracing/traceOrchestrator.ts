import { TracingEngine } from "./tracingEngine";
import type { TracingPort } from "./tracingPort";
import type { Span } from "./span";
import type { TraceContext } from "./traceContext";

export class TraceOrchestrator {
  private engine: TracingEngine;

  constructor(port: TracingPort) {
    this.engine = new TracingEngine(port);
  }

  start(service: string, stage: string, ctx?: TraceContext) {
    return this.engine.startSpan(service, stage, ctx);
  }

  finish(span: Span) {
    return this.engine.finishSpan(span);
  }
}
