// src/features/observability2/demo-data.ts

import {
  IncidentEvent,
  HotspotCluster,
  GraphNode,
  GraphEdge,
  PulseMetricSeries,
} from './panels';

import { ObservabilityPanelState } from './state';

export function createDemoState(): ObservabilityPanelState {
  return {
    tenantId: 'demo-tenant',
    env: 'prod',
    timeRange: {
      from: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
      to: new Date().toISOString(),
    },
    cursor: null,
    replayMode: 'live',
    isPlaying: false,
    playbackSpeed: 1,
    zoomLevel: 1,
    panelLayout: 'default',
  };
}

export function createDemoTimeline(): IncidentEvent[] {
  return [
    {
      id: 'evt1',
      incidentId: 'inc-001',
      timestamp: new Date().toISOString(),
      service: 'auth-service',
      source: 'gateway',
      env: 'prod',
      tenantId: 'demo-tenant',
      severity: 'warning',
      message: 'Login latency increased',
    },
    {
      id: 'evt2',
      incidentId: 'inc-002',
      timestamp: new Date(Date.now() - 20000).toISOString(),
      service: 'billing-service',
      source: 'worker',
      env: 'prod',
      tenantId: 'demo-tenant',
      severity: 'error',
      message: 'Payment processor timeout',
    },
  ];
}

export function createDemoHotspots(): HotspotCluster[] {
  return [
    {
      id: 'cluster-1',
      centroid: { x: 120, y: 80 },
      size: 12,
      severity: 'critical',
      services: ['billing-service', 'payment-gateway'],
      incidentIds: ['inc-002'],
    },
    {
      id: 'cluster-2',
      centroid: { x: 300, y: 200 },
      size: 5,
      severity: 'warning',
      services: ['auth-service'],
      incidentIds: ['inc-001'],
    },
  ];
}

export function createDemoGraphNodes(): GraphNode[] {
  return [
    {
      id: 'node-auth',
      label: 'Auth Service',
      service: 'auth-service',
      type: 'service',
      severity: 'warning',
      incidentCount: 3,
      isHotspot: false,
    },
    {
      id: 'node-billing',
      label: 'Billing Service',
      service: 'billing-service',
      type: 'service',
      severity: 'critical',
      incidentCount: 5,
      isHotspot: true,
    },
  ];
}

export function createDemoGraphEdges(): GraphEdge[] {
  return [
    {
      id: 'edge-1',
      from: 'node-auth',
      to: 'node-billing',
      callCount: 1200,
      errorRate: 0.12,
      latencyP95: 340,
    },
  ];
}

export function createDemoPulseMetrics(): PulseMetricSeries[] {
  return [
    {
      id: 'cpu',
      name: 'CPU Usage',
      unit: '%',
      points: [
        { timestamp: new Date(Date.now() - 60000).toISOString(), value: 42 },
        { timestamp: new Date().toISOString(), value: 55 },
      ],
    },
    {
      id: 'latency',
      name: 'Latency P95',
      unit: 'ms',
      points: [
        { timestamp: new Date(Date.now() - 60000).toISOString(), value: 210 },
        { timestamp: new Date().toISOString(), value: 340 },
      ],
    },
  ];
}
