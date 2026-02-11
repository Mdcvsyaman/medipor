import React, { useMemo } from "react";
import { Card } from "../../components/common";
import { useUnifiedIncident } from "../../context/UnifiedIncidentContext";
import { buildIncidentClusters } from "../../core/events/incidentCorrelationEngine";

export default function RootCausePanel() {
  const { incidents, currentIncident } = useUnifiedIncident();

  const insight = useMemo(() => {
    if (!currentIncident) return null;

    const clusters = buildIncidentClusters(incidents);
    const related = clusters.filter(c => c.services.includes(currentIncident.service));

    const co: Record<string, number> = {};
    related.forEach(c => {
      c.services.forEach(s => {
        if (s !== currentIncident.service) co[s] = (co[s] || 0) + 1;
      });
    });

    const suspects = Object.entries(co)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3);

    return { relatedCount: related.length, suspects };
  }, [incidents, currentIncident]);

  return (
    <Card className="p-6">
      <h2 className="text-xl font-bold mb-3">Root‑Cause Insight</h2>

      {!currentIncident && (
        <p className="text-sm text-slate-500">Select an incident from the timeline.</p>
      )}

      {currentIncident && insight && (
        <div className="space-y-3 text-sm">
          <p className="text-slate-600 dark:text-slate-300">
            Service <span className="font-mono">{currentIncident.service}</span> appears in{" "}
            <span className="font-semibold">{insight.relatedCount}</span> correlation cluster
            {insight.relatedCount === 1 ? "" : "s"}.
          </p>

          {insight.suspects.length > 0 ? (
            <ul className="list-disc list-inside text-xs text-slate-500 space-y-1">
              {insight.suspects.map(([s, c]) => (
                <li key={s}>
                  <span className="font-mono">{s}</span> — {c} co‑occurrence
                  {c === 1 ? "" : "s"}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-slate-500">No correlated services detected.</p>
          )}
        </div>
      )}
    </Card>
  );
}
