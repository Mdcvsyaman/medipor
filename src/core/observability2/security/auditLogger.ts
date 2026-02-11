// core/observability2/playbook/playbookEngine.ts

import { UnifiedEvent } from "../types";

export type PlaybookStep = {
  id: string;
  title: string;
  description?: string;
  run: (context: PlaybookContext) => Promise<PlaybookStepResult>;
};

export type PlaybookContext = {
  correlationId: string;
  events: UnifiedEvent[];
  rootCause?: UnifiedEvent | null;
  metadata?: Record<string, unknown>;
};

export type PlaybookStepResult = {
  stepId: string;
  success: boolean;
  timestamp: string;
  output?: string;
};

export type Playbook = {
  id: string;
  name: string;
  description?: string;
  steps: PlaybookStep[];
};

export class PlaybookEngine {
  private playbooks: Playbook[] = [];

  register(playbook: Playbook) {
    if (this.playbooks.find((p) => p.id === playbook.id)) {
      throw new Error(`Playbook already registered: ${playbook.id}`);
    }
    this.playbooks.push(playbook);
  }

  listPlaybooks() {
    return this.playbooks;
  }

  getPlaybook(id: string) {
    return this.playbooks.find((p) => p.id === id) ?? null;
  }

  async execute(
    playbookId: string,
    correlationId: string,
    events: UnifiedEvent[],
    rootCause?: UnifiedEvent | null
  ) {
    const playbook = this.getPlaybook(playbookId);
    if (!playbook) throw new Error(`Playbook not found: ${playbookId}`);

    const context: PlaybookContext = {
      correlationId,
      events,
      rootCause,
      metadata: {},
    };

    const results: PlaybookStepResult[] = [];

    for (const step of playbook.steps) {
      try {
        const result = await step.run(context);
        results.push({
          ...result,
          timestamp: new Date().toISOString(),
        });
      } catch (err: any) {
        results.push({
          stepId: step.id,
          success: false,
          timestamp: new Date().toISOString(),
          output: err?.message ?? "Unknown error",
        });
      }
    }

    return {
      playbookId,
      correlationId,
      results,
    };
  }
}

export const playbookEngine = new PlaybookEngine();
