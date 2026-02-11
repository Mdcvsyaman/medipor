// src/features/observability2/audit-logger.ts

import type { PanelEvent } from './state';

export interface Observability2AuditLogger {
  log(event: PanelEvent): Promise<void>;
}

export interface AuditLoggerOptions {
  endpoint: string;
  apiKey?: string;
  timeoutMs?: number;
}

export class HttpObservability2AuditLogger implements Observability2AuditLogger {
  private endpoint: string;
  private apiKey?: string;
  private timeoutMs: number;

  constructor(options: AuditLoggerOptions) {
    this.endpoint = options.endpoint;
    this.apiKey = options.apiKey;
    this.timeoutMs = options.timeoutMs ?? 3000;
  }

  async log(event: PanelEvent): Promise<void> {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), this.timeoutMs);

    try {
      await fetch(this.endpoint, {
        method: 'POST',
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          ...(this.apiKey ? { Authorization: `Bearer ${this.apiKey}` } : {}),
        },
        body: JSON.stringify(this.toAuditPayload(event)),
      });
    } catch (err) {
      console.error('[Observability2AuditLogger] log error', err);
    } finally {
      clearTimeout(timeout);
    }
  }

  private toAuditPayload(event: PanelEvent) {
    const { meta, type, payload } = event;

    return {
      occurred_at: meta.timestamp,
      user_id: meta.userId,
      role: meta.role,
      tenant_id: meta.tenantId,
      panel_id: meta.panelId,
      event_type: type,
      payload,
    };
  }
}

export const auditLogger2 = new HttpObservability2AuditLogger({
  endpoint: '/api/observability2/audit',
});
