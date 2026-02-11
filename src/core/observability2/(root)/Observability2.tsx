// core/observability2/Observability2.tsx

"use client";

import React from "react";
import { EnterpriseObservabilityPanel } from "./EnterpriseObservabilityPanel";
import { loadEvents, loadMetrics, loadIncidents } from "./loaders";

export function Observability2() {
  const events = loadEvents();
  const metrics = loadMetrics();
  const incidents = loadIncidents();

  return (
    <div className="space-y-4">
      <EnterpriseObservabilityPanel title="Events">
        <pre className="text-xs">{JSON.stringify(events, null, 2)}</pre>
      </EnterpriseObservabilityPanel>

      <EnterpriseObservabilityPanel title="Metrics">
        <pre className="text-xs">{JSON.stringify(metrics, null, 2)}</pre>
      </EnterpriseObservabilityPanel>

      <EnterpriseObservabilityPanel title="Incidents">
        <pre className="text-xs">{JSON.stringify(incidents, null, 2)}</pre>
      </EnterpriseObservabilityPanel>
    </div>
  );
}
