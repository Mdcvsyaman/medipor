import React from "react";
import { UnifiedIncidentProvider } from "../../context/UnifiedIncidentContext";

import IncidentTimelinePanel from "../observability2/panels/IncidentTimelinePanel";
import PulseOverlayPanel from "../observability2/panels/PulseOverlayPanel";
import HotspotPanel from "../hotspots/HotspotPanel";
import ClusterGraph from "../cluster-graph/ClusterGraph";
import ClusterGraphPanel from "../observability2/panels/ClusterGraphPanel";
import ReplayPage from "../replay/ReplayPage";

import LiveMicroserviceHealthPanel from "./LiveMicroserviceHealthPanel";
import ServiceDependencyGraphPanel from "./ServiceDependencyGraphPanel";
import RootCausePanel from "./RootCausePanel";
import SlaPredictorPanel from "./SlaPredictorPanel";
import ChaosControlPanel from "./ChaosControlPanel";
import ServiceKillSwitchPanel from "./ServiceKillSwitchPanel";
import AutoRecoverySimulatorPanel from "./AutoRecoverySimulatorPanel";
import CircuitBreakerVisualizerPanel from "./CircuitBreakerVisualizerPanel";
import DistributedTracingHeatmapPanel from "./DistributedTracingHeatmapPanel";

export default function AdminDashboard() {
  return (
    <UnifiedIncidentProvider>
      <div className="grid grid-cols-1 2xl:grid-cols-3 gap-6">
        {/* Sol sütun: timeline + pulse + root cause */}
        <div className="space-y-6 2xl:col-span-2">
          <IncidentTimelinePanel />
          <PulseOverlayPanel />
          <RootCausePanel />
        </div>

        {/* Orta sütun: health + hotspots + SLA + auto‑recovery */}
        <div className="space-y-6">
          <LiveMicroserviceHealthPanel />
          <HotspotPanel />
          <SlaPredictorPanel />
          <AutoRecoverySimulatorPanel />
        </div>

        {/* Sağ sütun: graph’lar + replay + chaos + ileri SRE araçları */}
        <div className="space-y-6">
          <ClusterGraphPanel />
          <ClusterGraph />
          <ServiceDependencyGraphPanel />
          <ReplayPage />
          <ChaosControlPanel />
          <ServiceKillSwitchPanel />
          <CircuitBreakerVisualizerPanel />
          <DistributedTracingHeatmapPanel />
        </div>
      </div>
    </UnifiedIncidentProvider>
  );
}
