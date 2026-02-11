import { smiOrchestrator } from "@/features/Unified Observability/orchestrators/smiOrchestrator";
import { SMIPanel } from "@/features/Unified Observability/ui/smiPanel";

export default async function Page() {
  const state = await smiOrchestrator();
  return <SMIPanel state={state} />;
}
