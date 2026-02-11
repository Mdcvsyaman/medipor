import React, { useMemo } from "react";
import { Card } from "../../components/common";
import { useUnifiedIncident } from "../../context/UnifiedIncidentContext";

type Health = "HEALTHY" | "DEGRADED" | "CRITICAL";

function sevScore(sev?: string) {
  return sev === "SEV-1" ? 4 : sev === "SEV-2" ? 3 : sev === "SEV-3" ? 2 : sev === "SEV-4" ? 1 : 0;
}

function scoreToHealth(score: number): Health {
  if (score >= 3.5) return "CRITICAL";
  if (score >= 1.5) return "DEGRADED";
  return "HEALTHY";
}

export default function LiveMicroserviceHealthPanel() {
  const { incidents } = useUnifiedIncident();

  const services = useMemo(() => {
    const map: Record<string, { score: number; count: number; last?: string }> = {};

    incidents.forEach(i => {
      const s = sevScore(i.severity);
      const cur = map[i.service] ?? { score: 0, count: 0 };
      map[i.service] = {
        score: Math.max(cur.score, s),
        count: cur.count + 1,
        last: i.severity
      };
    });

    return Object.entries(map)
      .map(([service, v]) => ({
        service,
        health: scoreToHealth(v.score),
        count: v.count,
        last: v.last
      }))
      .sort((a, b) => b.count - a.count);
  }, [incidents]);

  return (
    <Card className="p-6">
      <h2 className="text-xl font-bold mb-4">Live Microservice Health</h2>

      {services.length === 0 && <p className="text-sm text-slate-500">No incident data yet.</p>}

      <ul className="space-y-2 text-xs">
        {services.map(s => (
          <li
            key={s.service}
            className={`flex items-center justify-between rounded-lg border px-3 py-2 ${
              s.health === "CRITICAL"
                ? "bg-red-50 border-red-300 text-red-700 dark:bg-red-900/20 dark:border-red-700"
                : s.health === "DEGRADED"
                ? "bg-amber-50 border-amber-300 text-amber-700 dark:bg-amber-900/20 dark:border-amber-700"
                : "bg-emerald-50 border-emerald-300 text-emerald-700 dark:bg-emerald-900/20 dark:border-emerald-700"
            }`}
          >
            <div>
              <div className="font-semibold">{s.service}</div>
              <div className="opacity-70 text-[11px]">
                {s.count} incident • last {s.last}
              </div>
            </div>
            <span className="font-mono">{s.health}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
