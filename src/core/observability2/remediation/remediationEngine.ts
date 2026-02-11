// core/observability2/remediation/remediationEngine.ts

import { UnifiedEvent } from "../types";

export type RemediationAction = {
  id: string;
  label: string;
  description?: string;
  run: (context: RemediationContext) => Promise<RemediationResult>;
};

export type RemediationContext = {
  correlationId: string;
  events: UnifiedEvent[];
  rootCause?: UnifiedEvent | null;
  metadata?: Record<string, unknown>;
};

export type RemediationResult = {
  actionId: string;
  success: boolean;
  timestamp: string;
  details?: string;
};

export class RemediationEngine {
  private actions: RemediationAction[] = [];

  register(action: RemediationAction) {
    if (this.actions.find((a) => a.id === action.id)) {
      throw new Error(`Remediation action already registered: ${action.id}`);
    }
    this.actions.push(action);
  }

  listActions() {
    return this.actions;
  }

  async execute(
    correlationId: string,
    events: UnifiedEvent[],
    rootCause?: UnifiedEvent | null
  ): Promise<RemediationResult[]> {
    const context: RemediationContext = {
      correlationId,
      events,
      rootCause,
      metadata: {},
    };

    const results: RemediationResult[] = [];

    for (const action of this.actions) {
      try {
        const result = await action.run(context);
        results.push({
          ...result,
          timestamp: new Date().toISOString(),
        });
      } catch (err: any) {
        results.push({
          actionId: action.id,
          success: false,
          timestamp: new Date().toISOString(),
          details: err?.message ?? "Unknown error",
        });
      }
    }

    return results;
  }
}

export const remediationEngine = new RemediationEngine();
