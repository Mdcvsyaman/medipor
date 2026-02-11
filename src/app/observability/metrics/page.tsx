import { metricsOrchestrator } from "@/features/Unified Observability/orchestrators/metricsOrchestrator";
import { EnterpriseObservabilityPanel } from "@/features/Unified Observability/ui/EnterpriseObservabilityPanel";

export default async function Page() {
  const state = await metricsOrchestrator();
  return <EnterpriseObservabilityPanel mode="metrics" state={state} />;
}
