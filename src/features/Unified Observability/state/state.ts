// observability/state.ts

export type ReplayMode = 'live' | 'historical' | 'mixed';

export type Environment = 'prod' | 'staging' | 'dev' | (string & {});

export interface TimeRange {
  from: string; // ISO 8601
  to: string;   // ISO 8601
}

export interface ObservabilityPanelState {
  // Zorunlu context
  tenantId: string;
  env: Environment;

  // Zaman ve replay
  timeRange: TimeRange;
  cursor: string | null; // ISO 8601 veya logical cursor
  replayMode: ReplayMode;
  isPlaying: boolean;
  playbackSpeed: 0.5 | 1 | 2 | 4;

  // Seçimler / odak
  selectedIncidentId?: string | null;
  selectedClusterId?: string | null;
  focusService?: string | null;
  focusNodeId?: string | null; // graph node
  focusTraceId?: string | null;
  focusCorrelationId?: string | null;

  // UI state (layout vs data ayrımı korunuyor)
  zoomLevel: number; // timeline zoom
  panelLayout: 'default' | 'timeline-focused' | 'graph-focused' | 'custom';

  // Versiyonlama / snapshot
  snapshotVersion?: string | null;
}

// Panel kimliği (audit ve event routing için)
export type PanelId =
  | 'incident-timeline'
  | 'hotspot-map'
  | 'cluster-graph'
  | 'pulse-overlay'
  | (string & {});

// Ortak UI event meta
export interface PanelEventMeta {
  panelId: PanelId;
  userId: string;
  role: string;
  tenantId: string;
  timestamp: string; // ISO 8601
}

// Discriminated union: tüm panel event’leri
export type PanelEvent =
  | {
      type: 'timeline.cursor.change';
      meta: PanelEventMeta;
      payload: {
        cursor: string | null;
        timeRange: TimeRange;
        replayMode: ReplayMode;
      };
    }
  | {
      type: 'timeline.incident.select';
      meta: PanelEventMeta;
      payload: {
        incidentId: string | null;
      };
    }
  | {
      type: 'timeline.playback.toggle';
      meta: PanelEventMeta;
      payload: {
        isPlaying: boolean;
        playbackSpeed: ObservabilityPanelState['playbackSpeed'];
      };
    }
  | {
      type: 'timeline.zoom.change';
      meta: PanelEventMeta;
      payload: {
        zoomLevel: number;
      };
    }
  | {
      type: 'hotspot.cluster.select';
      meta: PanelEventMeta;
      payload: {
        clusterId: string | null;
      };
    }
  | {
      type: 'hotspot.cluster.hover';
      meta: PanelEventMeta;
      payload: {
        clusterId: string | null;
      };
    }
  | {
      type: 'graph.node.focus';
      meta: PanelEventMeta;
      payload: {
        nodeId: string;
        service?: string | null;
      };
    }
  | {
      type: 'graph.edge.focus';
      meta: PanelEventMeta;
      payload: {
        fromNodeId: string;
        toNodeId: string;
      };
    }
  | {
      type: 'state.layout.change';
      meta: PanelEventMeta;
      payload: {
        panelLayout: ObservabilityPanelState['panelLayout'];
      };
    };

// Event bus interface (implementation: Zustand, RxJS, vs.)
export interface ObservabilityEventBus {
  publish(event: PanelEvent): void;
  subscribe(
    handler: (event: PanelEvent) => void,
    options?: { panelId?: PanelId; types?: PanelEvent['type'][] }
  ): () => void; // unsubscribe
}
