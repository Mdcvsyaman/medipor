import { correlationOrchestrator } from "@/features/Unified Observability/orchestrators/correlationOrchestrator";
import { EnterpriseObservabilityPanel } from "@/features/Unified Observability/ui/EnterpriseObservabilityPanel";

export default async function Page() {
  const state = await correlationOrchestrator();
  return <EnterpriseObservabilityPanel mode="traces" state={state} />;
}
