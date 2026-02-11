import React, { useMemo } from "react";
import { Card } from "../../components/common";
import { useUnifiedIncident } from "../../context/UnifiedIncidentContext";
import { generateTrace, Span } from "../../core/tracing/TracingEngine";

const STAGES = ["ingress", "auth", "business", "db", "external"];

export default function DistributedTracingHeatmapPanel() {
  const { incidents } = useUnifiedIncident();

  const services = useMemo(
    () => Array.from(new Set(incidents.map(i => i.service))).sort(),
    [incidents]
  );

  const trace: Span[] = useMemo(
    () => (services.length > 0 ? generateTrace(services) : []),
    [services]
  );

  const colorForLatency = (value: number) => {
    if (value < 80) return "bg-emerald-600";
    if (value < 160) return "bg-amber-500";
    return "bg-red-600";
  };

  return (
    <Card className="p-6">
      <h2 className="text-xl font-bold mb-4">Distributed Tracing Heatmap</h2>

      {services.length === 0 && (
        <p className="text-sm text-slate-500">No services from incidents yet.</p>
      )}

      {services.length > 0 && (
        <div className="overflow-auto">
          <table className="min-w-full text-[11px]">
            <thead>
              <tr>
                <th className="text-left pr-2 py-1">Service</th>
                {STAGES.map(s => (
                  <th key={s} className="px-1 py-1 text-center capitalize">
                    {s}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {services.map(svc => (
                <tr key={svc}>
                  <td className="pr-2 py-1 font-mono">{svc}</td>
                  {STAGES.map(stage => {
                    const span = trace.find(
                      t => t.service === svc && t.stage === stage
                    );
                    const color = span
                      ? colorForLatency(span.duration)
                      : "bg-slate-700";

                    return (
                      <td key={stage} className="px-1 py-1">
                        <div className={`w-6 h-4 rounded ${color}`} />
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}
