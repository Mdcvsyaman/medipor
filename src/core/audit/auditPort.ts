// core/audit/auditPort.ts

import { AuditEntry, AuditAction } from "./auditTypes";

export interface AuditPort {
  record(entry: AuditEntry): Promise<void>;
  list(): Promise<AuditEntry[]>;
  filterByAction(action: AuditAction): Promise<AuditEntry[]>;
}
