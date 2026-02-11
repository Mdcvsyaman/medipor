import React, { useEffect, useState } from "react";
import { Card } from "../../components/common";

export default function ServiceDependencyGraphPanel() {
  const [selectedService, setSelectedService] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handler = (e: any) => {
      const svc = e.detail?.service || null;
      setSelectedService(svc);
    };

    window.addEventListener("service-node-selected", handler);
    return () => window.removeEventListener("service-node-selected", handler);
  }, []);

  return (
    <Card className="p-6">
      <h2 className="text-xl font-bold mb-2">Service Dependency Panel</h2>
      <p className="text-xs text-slate-500 mb-3">
        Click a node in the dependency graph to focus on a service.
      </p>

      <p className="text-xs">
        Selected service:{" "}
        <span className="font-mono">{selectedService ?? "none"}</span>
      </p>
    </Card>
  );
}
