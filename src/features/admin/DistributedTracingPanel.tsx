import React, { useEffect, useMemo, useState } from "react";
import { Card } from "../../components/common";
import { useUnifiedIncident } from "../../context/UnifiedIncidentContext";
import { generateTrace, Span } from "../../core/tracing/TracingEngine";

export default function DistributedTracingPanel() {
  const { incidents } = useUnifiedIncident();
  const [spans, setSpans] = useState<Span[]>([]);

  const services = useMemo(
    () => Array.from(new Set(incidents.map(i => i.service))).slice(0, 5),
    [incidents]
  );

  useEffect(() => {
    if (services.length > 0) {
      setSpans(generateTrace(services));
    } else {
      setSpans([]);
    }
  }, [services]);

  const maxEnd = Math.max(...spans.map(s => s.start + s.duration), 1);

  return (
    <Card className="p-6">
      <h2 className="text-xl font-bold mb-4">Distributed Tracing Timeline</h2>

      {spans.length === 0 && (
        <p className="text-xs text-slate-500">No trace data available.</p>
      )}

      <div className="space-y-2">
        {spans.map(span => (
          <div key={span.id} className="text-xs">
            <p className="font-mono text-slate-400 mb-1">
              {span.service} • {span.stage}
            </p>
            <div className="relative h-4 bg-slate-800 rounded">
              <div
                className="absolute top-0 h-4 rounded bg-blue-500"
                style={{
                  left: `${(span.start / maxEnd) * 100}%`,
                  width: `${(span.duration / maxEnd) * 100}%`
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
