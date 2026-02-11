import React, { useEffect, useMemo, useState } from "react";
import { Card } from "../../../components/common";
import { useUnifiedIncident } from "../../../context/UnifiedIncidentContext";

export default function IncidentTimelinePanel() {
  const { incidents, setCurrentIncident } = useUnifiedIncident();
  const [selectedService, setSelectedService] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const handler = (e: any) => {
      const svc = e.detail?.service || null;
      setSelectedService(svc);
    };
    window.addEventListener("cluster-node-selected", handler);
    return () => window.removeEventListener("cluster-node-selected", handler);
  }, []);

  const sorted = useMemo(
    () =>
      [...incidents].sort(
        (a, b) => new Date(a.startedAt).getTime() - new Date(b.startedAt).getTime()
      ),
    [incidents]
  );

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xl font-bold">Incident Timeline</h2>
        <p className="text-xs text-slate-500">
          {selectedService
            ? `Filtered by service: ${selectedService}`
            : "Showing all services"}
        </p>
      </div>

      <div className="space-y-2 max-h-72 overflow-auto text-xs">
        {sorted.map(inc => {
          const isMatch =
            !selectedService || inc.service === selectedService;

          return (
            <button
              key={inc.id}
              onClick={() => setCurrentIncident(inc)}
              className={`w-full text-left px-3 py-2 rounded border flex items-center justify-between ${
                isMatch
                  ? "border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/40"
                  : "border-slate-200/40 dark:border-slate-800/40 opacity-40"
              }`}
            >
              <div>
                <p className="font-semibold text-[11px]">
                  {inc.title}{" "}
                  <span className="ml-1 font-mono text-[10px] text-slate-500">
                    ({inc.severity})
                  </span>
                </p>
                <p className="text-[10px] text-slate-500">
                  {inc.service} • started {inc.startedAt}
                </p>
              </div>
              <span className="text-[10px] text-slate-400">{inc.id}</span>
            </button>
          );
        })}

        {sorted.length === 0 && (
          <p className="text-xs text-slate-500">No incidents in current mode.</p>
        )}
      </div>
    </Card>
  );
}
