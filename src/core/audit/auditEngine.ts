// core/audit/auditEngine.ts

import { AuditPort } from "./auditPort";
import { AuditEntry, AuditAction } from "./auditTypes";

export class AuditEngine {
  private adapter: AuditPort;

  constructor(adapter: AuditPort) {
    this.adapter = adapter;
  }

  async log(
    actor: string,
    action: AuditAction,
    resource: string,
    metadata?: Record<string, unknown>
  ): Promise<AuditEntry> {
    const entry: AuditEntry = {
      id: `audit-${Math.random().toString(36).slice(2, 10)}`,
      actor,
      action,
      resource,
      timestamp: new Date().toISOString(),
      metadata,
    };

    await this.adapter.record(entry);
    return entry;
  }

  async list(): Promise<AuditEntry[]> {
    return this.adapter.list();
  }

  async filter(action: AuditAction): Promise<AuditEntry[]> {
    return this.adapter.filterByAction(action);
  }
}
