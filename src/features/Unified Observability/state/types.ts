// src/features/observability2/types.ts

//
// 1) INCIDENTS
//

export interface IncidentEvent {
  id: string;
  incidentId: string;
  timestamp: string;
  service: string;
  source: string;
  env: string;
  tenantId: string;
  severity: 'info' | 'warning' | 'error' | 'critical';
  message: string;
}

//
// 2) GRAPH
//

export interface GraphNode {
  id: string;
  label: string;
  service: string;
  type: 'service' | 'db' | 'queue' | 'external';
  severity: 'info' | 'warning' | 'error' | 'critical';
  incidentCount: number;
  isHotspot: boolean;
}

export interface GraphEdge {
  id: string;
  from: string;
  to: string;
  callCount: number;
  errorRate: number;
  latencyP95: number;
}

export interface GraphResponse {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

//
// 3) HOTSPOTS
//

export interface HotspotCluster {
  id: string;
  centroid: { x: number; y: number };
  size: number;
  severity: 'info' | 'warning' | 'error' | 'critical';
  services: string[];
  incidentIds: string[];
}

//
// 4) METRICS
//

export interface PulseMetricPoint {
  timestamp: string;
  value: number;
}

export interface PulseMetricSeries {
  id: string;
  name: string;
  unit: string;
  points: PulseMetricPoint[];
}
