import { incidents } from "@/core/observability2/(root)/incidents";

export async function incidentsOrchestrator() {
  const data = await incidents.getActiveIncidents();
  const timeline = await incidents.getTimeline();
  return {
    list: data,
    timeline,
  };
}
