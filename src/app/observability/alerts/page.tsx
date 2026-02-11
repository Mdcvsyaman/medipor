import { incidentsOrchestrator } from "@/features/Unified Observability/orchestrators/incidentsOrchestrator";
import { EnterpriseObservabilityPanel } from "@/features/Unified Observability/ui/EnterpriseObservabilityPanel";

export default async function Page() {
  const state = await incidentsOrchestrator();
  return <EnterpriseObservabilityPanel mode="alerts" state={state} />;
}
