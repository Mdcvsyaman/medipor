import type { Span } from "./span";

export interface TracingPort {
  onSpanStart(span: Span): void;
  onSpanFinish(span: Span): void;
}
