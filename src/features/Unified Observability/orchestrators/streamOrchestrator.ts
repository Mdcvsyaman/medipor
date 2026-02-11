import { stream } from "@/core/observability2/(root)/stream";

export async function streamOrchestrator() {
  const data = await stream.getLiveStream();
  return {
    stream: data,
  };
}
