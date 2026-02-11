// core/audit/adapters/mockAuditAdapter.ts

import { AuditPort } from "../auditPort";
import { AuditEntry, AuditAction } from "../auditTypes";

export class MockAuditAdapter implements AuditPort {
  private entries: AuditEntry[] = [];

  async record(entry: AuditEntry): Promise<void> {
    this.entries.push(entry);
  }

  async list(): Promise<AuditEntry[]> {
    return this.entries;
  }

  async filterByAction(action: AuditAction): Promise<AuditEntry[]> {
    return this.entries.filter((e) => e.action === action);
  }
}

export const mockAuditAdapter = new MockAuditAdapter();
