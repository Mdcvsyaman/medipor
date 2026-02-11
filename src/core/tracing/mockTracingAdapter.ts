import type { TracingPort } from "./tracingPort";
import type { Span } from "./span";

export const mockTracingAdapter: TracingPort = {
  onSpanStart(span: Span) {
    console.log("[TRACE START]", span);
  },
  onSpanFinish(span: Span) {
    console.log("[TRACE FINISH]", span);
  }
};
