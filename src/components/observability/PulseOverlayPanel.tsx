import React, { useMemo } from "react";
import { Card } from "../../../components/common";
import { useUnifiedIncident } from "../../../context/UnifiedIncidentContext";

export default function PulseOverlayPanel() {
  const { incidents, currentIncident } = useUnifiedIncident();

  const stats = useMemo(() => {
    const total = incidents.length;
    const sev1 = incidents.filter(i => i.severity === "SEV-1").length;
    const sev2 = incidents.filter(i => i.severity === "SEV-2").length;
    const sev3 = incidents.filter(i => i.severity === "SEV-3").length;
    const sev4 = incidents.filter(i => i.severity === "SEV-4").length;
    return { total, sev1, sev2, sev3, sev4 };
  }, [incidents]);

  const pulse =
    stats.sev1 > 0
      ? "animate-[pulse_1.2s_ease-in-out_infinite]"
      : stats.sev2 > 0
      ? "animate-[pulse_1.6s_ease-in-out_infinite]"
      : stats.sev3 > 0
      ? "animate-[pulse_2s_ease-in-out_infinite]"
      : stats.total > 0
      ? "animate-[pulse_2.4s_ease-in-out_infinite]"
      : "";

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">System Pulse</h2>
        <span className="text-xs text-slate-500">
          {stats.total} active incident{stats.total === 1 ? "" : "s"}
        </span>
      </div>

      <div className="relative h-20 rounded-lg bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 opacity-40 bg-gradient-to-r from-emerald-400 via-yellow-400 to-red-500" />
        <div className={`absolute inset-0 ${pulse}`} />
        <div className="relative z-10 flex items-center justify-between px-4 h-full text-xs text-slate-100">
          <span>
            SEV‑1: {stats.sev1} • SEV‑2: {stats.sev2} • SEV‑3: {stats.sev3} • SEV‑4: {stats.sev4}
          </span>

          {currentIncident && (
            <span className="font-mono">
              {currentIncident.severity} — {currentIncident.service}
            </span>
          )}
        </div>
      </div>
    </Card>
  );
}
