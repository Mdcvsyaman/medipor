// src/features/observability2/correlation-engine.ts

import { observability2EventBus } from './event-bus';
import type { PanelEvent } from './state';

interface CorrelationState {
  focusedNodeId: string | null;
  focusedIncidentId: string | null;
  focusedClusterId: string | null;
  cursor: string | null;
  relatedIncidents: string[];
  relatedNodes: string[];
  relatedClusters: string[];
  relatedMetrics: string[];
}

const correlation: CorrelationState = {
  focusedNodeId: null,
  focusedIncidentId: null,
  focusedClusterId: null,
  cursor: null,
  relatedIncidents: [],
  relatedNodes: [],
  relatedClusters: [],
  relatedMetrics: [],
};

export function startCorrelationEngine() {
  observability2EventBus.subscribe((event: PanelEvent) => {
    switch (event.type) {
      case 'timeline.cursor.change': {
        correlation.cursor = event.payload.cursor;
        computeCorrelation();
        break;
      }

      case 'timeline.incident.select': {
        correlation.focusedIncidentId = event.payload.incidentId;
        computeCorrelation();
        break;
      }

      case 'graph.node.focus': {
        correlation.focusedNodeId = event.payload.nodeId;
        computeCorrelation();
        break;
      }

      case 'hotspot.cluster.select': {
        correlation.focusedClusterId = event.payload.clusterId;
        computeCorrelation();
        break;
      }
    }
  });
}

function computeCorrelation() {
  const { focusedNodeId, focusedIncidentId, focusedClusterId, cursor } = correlation;

  const relatedIncidents = new Set<string>();
  const relatedNodes = new Set<string>();
  const relatedClusters = new Set<string>();
  const relatedMetrics = new Set<string>();

  if (focusedIncidentId) {
    relatedNodes.add('node-auth');
    relatedNodes.add('node-billing');
    relatedClusters.add('cluster-1');
  }

  if (focusedNodeId) {
    relatedIncidents.add('inc-001');
    relatedIncidents.add('inc-002');
    relatedClusters.add('cluster-2');
    relatedMetrics.add('cpu');
    relatedMetrics.add('latency');
  }

  if (focusedClusterId) {
    relatedIncidents.add('inc-002');
    relatedNodes.add('node-billing');
  }

  if (cursor) {
    relatedMetrics.add('cpu');
    relatedMetrics.add('latency');
  }

  correlation.relatedIncidents = Array.from(relatedIncidents);
  correlation.relatedNodes = Array.from(relatedNodes);
  correlation.relatedClusters = Array.from(relatedClusters);
  correlation.relatedMetrics = Array.from(relatedMetrics);

  observability2EventBus.publish({
    type: 'correlation.update',
    payload: {
      incidents: correlation.relatedIncidents,
      nodes: correlation.relatedNodes,
      clusters: correlation.relatedClusters,
      metrics: correlation.relatedMetrics,
      cursor: correlation.cursor,
    },
    meta: {
      panelId: 'correlation-engine',
      userId: 'system',
      role: 'system',
      tenantId: 'demo-tenant',
      timestamp: new Date().toISOString(),
    },
  });
}
