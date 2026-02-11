import { SMIEngine } from "@/smi/SMIEngine";

export async function smiOrchestrator() {
  const topology = await SMIEngine.getTopology();
  const latency = await SMIEngine.getLatencyMatrix();
  const traffic = await SMIEngine.getTrafficFlow();
  const anomalies = await SMIEngine.getAnomalies();

  return {
    topology,
    latency,
    traffic,
    anomalies,
  };
}
