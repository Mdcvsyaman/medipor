// core/observability2/audit.ts

export type AuditRecord = {
  id: string;
  action: string;
  actor?: string;
  timestamp: string;
  metadata?: Record<string, unknown>;
};
