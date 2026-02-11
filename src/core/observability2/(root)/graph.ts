// core/observability2/graph.ts

import { ServiceNode, ServiceEdge } from "./types";

export type ServiceGraph = {
  nodes: ServiceNode[];
  edges: ServiceEdge[];
};

export function buildGraph(nodes: ServiceNode[], edges: ServiceEdge[]): ServiceGraph {
  return { nodes, edges };
}
