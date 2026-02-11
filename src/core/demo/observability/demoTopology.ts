// core/demo/observability/demoTopology.ts

import { ServiceNode, ServiceEdge } from "../../observability2/types";

export function generateDemoTopology() {
  const nodes: ServiceNode[] = [
    { id: "gateway", label: "Gateway" },
    { id: "auth", label: "Auth" },
    { id: "billing", label: "Billing" },
    { id: "patient", label: "Patient" },
    { id: "doctor", label: "Doctor" },
  ];

  const edges: ServiceEdge[] = [
    { from: "gateway", to: "auth" },
    { from: "gateway", to: "patient" },
    { from: "gateway", to: "doctor" },
    { from: "auth", to: "billing" },
    { from: "patient", to: "billing" },
  ];

  return { nodes, edges };
}
