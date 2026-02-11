import { eventOrchestrator } from "@/features/Unified Observability/orchestrators/eventOrchestrator";
import { EnterpriseObservabilityPanel } from "@/features/Unified Observability/ui/EnterpriseObservabilityPanel";

export default async function Page() {
  const state = await eventOrchestrator();
  return <EnterpriseObservabilityPanel mode="logs" state={state} />;
}
