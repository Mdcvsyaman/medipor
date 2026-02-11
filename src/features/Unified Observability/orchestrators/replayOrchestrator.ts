import { replayEngine } from "@/core/replay/replayEngine";

export async function replayOrchestrator() {
  const sessions = await replayEngine.getRecentSessions();
  return {
    sessions,
  };
}
