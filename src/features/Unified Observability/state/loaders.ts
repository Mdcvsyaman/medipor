// src/features/observability2/loaders.ts

import type {
  IncidentEvent,
  GraphResponse,
  HotspotCluster,
  PulseMetricSeries,
} from './types';

export async function loadTimeline(): Promise<IncidentEvent[]> {
  const res = await fetch('/api/observability2/incidents');
  if (!res.ok) throw new Error('Failed to load incidents');
  return res.json();
}

export async function loadGraph(): Promise<GraphResponse> {
  const res = await fetch('/api/observability2/graph');
  if (!res.ok) throw new Error('Failed to load graph');
  return res.json();
}

export async function loadHotspots(): Promise<HotspotCluster[]> {
  const res = await fetch('/api/observability2/hotspots');
  if (!res.ok) throw new Error('Failed to load hotspots');
  return res.json();
}

export async function loadMetrics(): Promise<PulseMetricSeries[]> {
  const res = await fetch('/api/observability2/metrics');
  if (!res.ok) throw new Error('Failed to load metrics');
  return res.json();
}
