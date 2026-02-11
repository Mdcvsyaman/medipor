import React, { useEffect, useState } from "react";
import { Card } from "../../../components/common";

export default function ClusterGraphPanel() {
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

  return (
    <Card className="p-6">
      <h2 className="text-xl font-bold mb-2">Cluster Graph Panel</h2>
      <p className="text-xs text-slate-500 mb-3">
        Click a node in the force‑directed graph to focus on a service. Timeline and
        other panels react to this selection.
      </p>

      <div className="text-xs">
        <p className="mb-1">
          Selected service:{" "}
          <span className="font-mono">
            {selectedService ?? "none"}
          </span>
        </p>
        <div className="flex items-center gap-3 mt-2">
          <LegendDot color="#dc2626" label="SEV‑1" />
          <LegendDot color="#ea580c" label="SEV‑2" />
          <LegendDot color="#facc15" label="SEV‑3" />
          <LegendDot color="#3b82f6" label="SEV‑4" />
        </div>
      </div>
    </Card>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-1 text-[11px] text-slate-500">
      <span
        className="inline-block w-3 h-3 rounded-full"
        style={{ backgroundColor: color }}
      />
      <span>{label}</span>
    </div>
  );
}
