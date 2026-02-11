import { eventBus } from "../events/eventBus";
import type { TracingPort } from "./tracingPort";
import type { Span } from "./span";

export const eventBusTracingAdapter: TracingPort = {
  onSpanStart(span: Span) {
    eventBus.publish({
      type: "TRACE_SPAN_START",
      payload: span
    });
  },

  onSpanFinish(span: Span) {
    eventBus.publish({
      type: "TRACE_SPAN_FINISH",
      payload: span
    });

    eventBus.publish({
      type: "TRACE_SPAN",
      payload: span
    });

    eventBus.publish({
      type: "TRACE_GRAPH_EDGE",
      payload: {
        from: span.parentId,
        to: span.id,
        service: span.service
      }
    });
    eventBus.publish({
  type: "REPLAY_TRACE_SPAN",
  payload: span,
  timestamp: Date.now()
});


    eventBus.publish({
      type: "TRACE_HOTSPOT",
      payload: {
        service: span.service,
        duration: span.duration
      }
    });

    eventBus.publish({
      type: "REPLAY_TRACE_SPAN",
      payload: span,
      timestamp: Date.now()
    });
  }
};
