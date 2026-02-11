import React, { useMemo } from "react";
import { Card } from "../../components/common";
import { buildIncidentClusters } from "../../core/events/incidentCorrelationEngine";
import { useUnifiedIncident } from "../../context/UnifiedIncidentContext";

export default function HotspotPanel() {
  const { incidents } = useUnifiedIncident();

  const { sorted, maxCount } = useMemo(() => {
    const clusters = buildIncidentClusters(incidents);
    const counts: Record<string, number> = {};

    clusters.forEach(c => {
      c.services.forEach(s => {
        counts[s] = (counts[s] || 0) + 1;
      });
    });

    const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    const max = entries.length ? entries[0][1] : 1;

    return { sorted: entries, maxCount: max };
  }, [incidents]);

  return (
    <Card className="p-6">
      <h2 className="text-xl font-bold">Correlation Hotspots</h2>

      {sorted.length === 0 && (
        <p className="text-slate-500 text-sm">No correlation data yet.</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        {sorted.map(([service, count]) => (
          <div
            key={service}
            className="p-3 rounded-lg border dark:border-slate-700 bg-red-50 dark:bg-red-900/20"
          >
            <div className="flex justify-between text-xs mb-1">
              <span className="font-semibold text-red-700 dark:text-red-300">
                {service}
              </span>
              <span className="text-slate-500 dark:text-slate-400">
                {count} clusters
              </span>
            </div>
            <div className="w-full h-2 bg-red-100 dark:bg-red-950 rounded">
              <div
                className="h-2 rounded bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600"
                style={{ width: `${(count / maxCount) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
