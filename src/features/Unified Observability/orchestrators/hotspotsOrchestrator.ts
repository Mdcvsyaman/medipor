import { hotspots } from "@/core/observability2/(root)/hotspots";

export async function hotspotsOrchestrator() {
  const data = await hotspots.getCurrentHotspots();
  return {
    list: data,
  };
}
