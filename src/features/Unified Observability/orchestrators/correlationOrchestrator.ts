import { incidentCorrelationEngine } from "@/core/observability2/incidentCorrelationEngine";

export async function correlationOrchestrator() {
  const traces = await incidentCorrelationEngine.getCorrelatedTraces();
  return {
    traces,
  };
}
