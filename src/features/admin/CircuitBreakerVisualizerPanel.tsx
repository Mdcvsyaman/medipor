import React, { useMemo } from "react";
import { Card } from "../../components/common";
import { useUnifiedIncident } from "../../context/UnifiedIncidentContext";

type State = "CLOSED" | "HALF_OPEN" | "OPEN";

function stateForService(service: string, sevMax: number): State {
  if (sevMax >= 4) return "OPEN";
  if (sevMax >= 2) return "HALF_OPEN";
  return "CLOSED";
}

export default function CircuitBreakerVisualizerPanel() {
  const { incidents } = useUnifiedIncident();

  const services = useMemo(() => {
    const map: Record<string, number> = {};
    incidents.forEach(i => {
      const sev =
        i.severity === "SEV-1"
          ? 4
          : i.severity === "SEV-2"
          ? 3
          : i.severity === "SEV-3"
          ? 2
          : i.severity === "SEV-4"
          ? 1
          : 0;
      map[i.service] = Math.max(map[i.service] ?? 0, sev);
    });
    return Object.entries(map)
      .map(([service, sevMax]) => ({
        service,
        sevMax,
        state: stateForService(service, sevMax)
      }))
      .sort((a, b) => b.sevMax - a.sevMax);
  }, [incidents]);

  return (
    <Card className="p-6">
      <h2 className="text-xl font-bold mb-4">Circuit Breaker Visualizer</h2>

      {services.length === 0 && (
        <p className="text-sm text-slate-500">No incident‑driven breaker state yet.</p>
      )}

      <ul className="space-y-2 text-xs">
        {services.map(s => (
          <li
            key={s.service}
            className="flex items-center justify-between rounded border px-3 py-2 dark:border-slate-700"
          >
            <span className="font-mono">{s.service}</span>
            <span
              className={`px-2 py-1 rounded border ${
                s.state === "OPEN"
                  ? "bg-red-600 text-white border-red-700"
                  : s.state === "HALF_OPEN"
                  ? "bg-amber-500 text-white border-amber-600"
                  : "bg-emerald-600 text-white border-emerald-700"
              }`}
            >
              {s.state}
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
