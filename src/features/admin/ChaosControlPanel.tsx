import React, { useState } from "react";
import { Card } from "../../components/common/Card";

const MODES = [
  { id: "normal", label: "Normal" },
  { id: "latency-storm", label: "Latency Storm" },
  { id: "db-meltdown", label: "DB Meltdown" },
  { id: "dependency-cascade", label: "Dependency Cascade" },
  { id: "chaos", label: "Chaos Mode" },
  { id: "traffic-spike", label: "Traffic Spike" },
  { id: "incident-inject", label: "Inject Incident" },
  { id: "service-failure", label: "Service Failure" }
];

export default function ChaosControlPanel() {
  const [mode, setMode] = useState("normal");

  const applyMode = async (m: string) => {
    setMode(m);

    if (typeof window !== "undefined") {
      localStorage.setItem("observabilityMode", m);
    }

    await fetch(`/api/observability/ws?mode=${m}`);
    await fetch(`/api/observability/incidents?mode=${m}`);

    if (typeof window !== "undefined") {
      const ev = new CustomEvent("observability-mode-changed", {
        detail: { mode: m }
      });
      window.dispatchEvent(ev);
    }
  };

  return (
    <Card className="p-6">
      <h2 className="text-xl font-bold mb-4">Chaos Control Panel</h2>

      <div className="grid grid-cols-2 gap-3">
        {MODES.map(m => (
          <button
            key={m.id}
            onClick={() => applyMode(m.id)}
            className={`px-3 py-2 rounded text-sm border transition ${
              mode === m.id
                ? "bg-red-600 text-white border-red-700"
                : "bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <p className="text-xs text-slate-500 mt-4">
        Current mode: <span className="font-mono">{mode}</span>
      </p>
    </Card>
  );
}
