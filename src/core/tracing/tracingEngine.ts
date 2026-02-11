import { TraceContext } from "./traceContext";
import type { Span } from "./span";
import type { TracingPort } from "./tracingPort";

export class TracingEngine {
  constructor(private port: TracingPort) {}

  startSpan(
    service: string,
    stage: string,
    ctx?: TraceContext
  ): { span: Span; ctx: TraceContext } {
    const traceId = ctx?.traceId ?? `trace-${crypto.randomUUID()}`;
    const parentId = ctx?.spanId ?? null;

    const span: Span = {
      id: `span-${crypto.randomUUID()}`,
      traceId,
      parentId,
      service,
      stage,
      start: performance.now(),
      duration: 0
    };

    this.port.onSpanStart(span);

    return {
      span,
      ctx: new TraceContext(traceId, span.id)
    };
  }

  finishSpan(span: Span): Span {
    const end = performance.now();
    const finished: Span = {
      ...span,
      duration: end - span.start
    };

    this.port.onSpanFinish(finished);
    return finished;
  }
}
