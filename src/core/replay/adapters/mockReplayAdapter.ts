// core/replay/adapters/mockReplayAdapter.ts

import { ReplayPort } from "../replayPort";
import { DomainEvent, ReplayResult } from "../replayTypes";

export class MockReplayAdapter implements ReplayPort {
  async loadEvents(): Promise<DomainEvent[]> {
    return [
      {
        id: "evt-1",
        type: "PatientRegistered",
        timestamp: new Date().toISOString(),
        payload: { patientId: "p1" },
      },
      {
        id: "evt-2",
        type: "AppointmentScheduled",
        timestamp: new Date().toISOString(),
        payload: { patientId: "p1", date: "2026-02-10" },
      },
    ];
  }

  async replay(events: DomainEvent[]): Promise<ReplayResult> {
    return {
      success: true,
      steps: events.map((e) => `Mock replay: ${e.type}`),
      startedAt: new Date().toISOString(),
      finishedAt: new Date().toISOString(),
    };
  }
}

export const mockReplayAdapter = new MockReplayAdapter();
