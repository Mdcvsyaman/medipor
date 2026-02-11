import { replayOrchestrator } from "@/features/Unified Observability/orchestrators/replayOrchestrator";
import { EnterpriseObservabilityContainer } from "@/features/Unified Observability/ui/EnterpriseObservabilityContainer";

export default async function Page() {
  const state = await replayOrchestrator();
  return <EnterpriseObservabilityContainer state={state} />;
}
