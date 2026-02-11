// core/observability2/session/sessionRecorder.ts

import { UnifiedEvent } from "../types";

export type RecordedSession = {
  id: string;
  events: UnifiedEvent[];
  startedAt: string;
  endedAt?: string;
};

export class SessionRecorder {
  private sessions = new Map<string, RecordedSession>();

  start(sessionId: string) {
    if (this.sessions.has(sessionId)) {
      throw new Error(`Session already exists: ${sessionId}`);
    }

    this.sessions.set(sessionId, {
      id: sessionId,
      events: [],
      startedAt: new Date().toISOString(),
    });
  }

  record(sessionId: string, event: UnifiedEvent) {
    const session = this.sessions.get(sessionId);
    if (!session) throw new Error(`Session not found: ${sessionId}`);

    session.events.push(event);
  }

  stop(sessionId: string) {
    const session = this.sessions.get(sessionId);
    if (!session) throw new Error(`Session not found: ${sessionId}`);

    session.endedAt = new Date().toISOString();
  }

  get(sessionId: string): RecordedSession | null {
    return this.sessions.get(sessionId) ?? null;
  }

  list(): RecordedSession[] {
    return [...this.sessions.values()];
  }
}

export const sessionRecorder = new SessionRecorder();
