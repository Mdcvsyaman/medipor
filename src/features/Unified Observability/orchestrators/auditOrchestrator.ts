import { audit } from "@/core/observability2/(root)/audit";

export async function auditOrchestrator() {
  const entries = await audit.getRecentAuditLog();
  return {
    entries,
  };
}
