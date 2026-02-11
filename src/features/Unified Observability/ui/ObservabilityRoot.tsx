import {
  smiOrchestrator,
  metricsOrchestrator,
  eventOrchestrator,
  correlationOrchestrator,
  incidentsOrchestrator,
  hotspotsOrchestrator,
  replayOrchestrator,
  streamOrchestrator,
  auditOrchestrator,
} from "@/features/Unified Observability/orchestrators/wire-up";

import { SMIPanel } from "@/features/Unified Observability/ui/smiPanel";
import {
  MetricsOverviewPanel,
  LogsOverviewPanel,
  TracesOverviewPanel,
  IncidentSummaryPanel,
  HotspotPanel as HotspotOverviewPanel,
  ReplaySummaryPanel,
} from "@/features/Unified Observability/ui/panels";

import { ClusterGraphPanel } from "@/components/observability/ClusterGraphPanel";
import { ServiceHealth } from "@/components/observability/ServiceHealth";
import { PulseOverlayPanel } from "@/components/observability/PulseOverlayPanel";
import { IncidentTimelinePanel } from "@/components/observability/IncidentTimelinePanel";

export default async function ObservabilityRoot() {
  const [
    smi,
    metrics,
    logs,
    traces,
    incidents,
    hotspots,
    replay,
    stream,
    audit,
  ] = await Promise.all([
    smiOrchestrator(),
    metricsOrchestrator(),
    eventOrchestrator(),
    correlationOrchestrator(),
    incidentsOrchestrator(),
    hotspotsOrchestrator(),
    replayOrchestrator(),
    streamOrchestrator(),
    auditOrchestrator(),
  ]);

  return (
    <div className="observability-root space-y-6">

      {/* SMI Overlay */}
      <SMIPanel state={smi} />

      {/* Topology + Health + Pulse */}
      <ClusterGraphPanel topology={smi.topology} />
      <ServiceHealth data={metrics.health} />
      <PulseOverlayPanel data={logs.pulse} />

      {/* Unified Overview Panels */}
      <MetricsOverviewPanel data={metrics} />
      <LogsOverviewPanel data={logs} />
      <TracesOverviewPanel data={traces} />
      <IncidentSummaryPanel data={incidents} />
      <HotspotOverviewPanel data={hotspots} />
      <ReplaySummaryPanel data={replay} />

      {/* Timeline */}
      <IncidentTimelinePanel data={incidents.timeline} />
    </div>
  );
}
