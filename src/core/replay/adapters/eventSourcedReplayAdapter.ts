// core/replay/adapters/eventSourcedReplayAdapter.ts

import { ReplayPort } from "../replayPort";
import { DomainEvent, ReplayResult } from "../replayTypes";

export class EventSourcedReplayAdapter implements ReplayPort {
  async loadEvents(): Promise<DomainEvent[]> {
    return [];
  }

  async replay(events: DomainEvent[]): Promise<ReplayResult> {
    return {
      success: true,
      steps: events.map((e) => `Replayed ${e.type}`),
      startedAt: new Date().toISOString(),
      finishedAt: new Date().toISOString(),
    };
  }
}

export const eventSourcedReplayAdapter = new EventSourcedReplayAdapter();
