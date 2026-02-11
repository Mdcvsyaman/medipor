// core/observability2/auditLogger.ts

import { AuditRecord } from "./audit";

export class AuditLogger {
  private records: AuditRecord[] = [];

  log(action: string, metadata?: Record<string, unknown>) {
    this.records.push({
      id: `audit-${Math.random().toString(36).slice(2, 10)}`,
      action,
      timestamp: new Date().toISOString(),
      metadata,
    });
  }

  getAll() {
    return this.records;
  }
}

export const auditLogger = new AuditLogger();
