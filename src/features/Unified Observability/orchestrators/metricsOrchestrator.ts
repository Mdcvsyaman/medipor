import { metricsEngine } from "@/core/metrics/metricsEngine";

export async function metricsOrchestrator() {
  const metrics = await metricsEngine.getOverview();
  return {
    ...metrics,
    health: metrics.health || {},
  };
}
