import React, { useMemo, useState } from "react";
import { Card } from "../../components/common";
import { useUnifiedIncident } from "../../context/UnifiedIncidentContext";

export default function ServiceKillSwitchPanel() {
  const { incidents } = useUnifiedIncident();
  const [killed, setKilled] = useState<Record<string, boolean>>({});

  const services = useMemo(
    () => Array.from(new Set(incidents.map(i => i.service))).sort(),
    [incidents]
  );

  const toggle = (s: string) =>
    setKilled(prev => ({ ...prev, [s]: !prev[s] }));

  return (
    <Card className="p-6">
      <h2 className="text-xl font-bold mb-4">Service Kill‑Switch</h2>

      {services.length === 0 && (
        <p className="text-sm text-slate-500">No services from incidents yet.</p>
      )}

      <ul className="space-y-2 text-xs">
        {services.map(s => (
          <li
            key={s}
            className="flex items-center justify-between rounded border px-3 py-2 dark:border-slate-700"
          >
            <span className="font-mono">{s}</span>
            <button
              onClick={() => toggle(s)}
              className={`px-2 py-1 rounded text-[11px] border ${
                killed[s]
                  ? "bg-red-600 text-white border-red-700"
                  : "bg-emerald-600 text-white border-emerald-700"
              }`}
            >
              {killed[s] ? "KILLED" : "RUNNING"}
            </button>
          </li>
        ))}
      </ul>
    </Card>
  );
}
