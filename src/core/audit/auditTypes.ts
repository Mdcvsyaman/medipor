// core/audit/auditTypes.ts

export type AuditAction =
  | "create"
  | "update"
  | "delete"
  | "login"
  | "logout"
  | "access";

export type AuditEntry = {
  id: string;
  actor: string;
  action: AuditAction;
  resource: string;
  timestamp: string;
  metadata?: Record<string, unknown>;
};
