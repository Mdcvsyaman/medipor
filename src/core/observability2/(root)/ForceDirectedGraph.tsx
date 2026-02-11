// core/observability2/ForceDirectedGraph.tsx

"use client";

import React from "react";
import { ServiceGraph } from "./graph";

export function ForceDirectedGraph({ graph }: { graph: ServiceGraph }) {
  return (
    <div className="p-4 border rounded-md">
      <pre className="text-xs">{JSON.stringify(graph, null, 2)}</pre>
    </div>
  );
}
