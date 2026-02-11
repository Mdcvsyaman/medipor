// core/replay/replayTypes.ts

export type DomainEvent = {
  id: string;
  type: string;
  timestamp: string;
  payload: Record<string, unknown>;
};

export type ReplayContext = {
  events: DomainEvent[];
  metadata?: Record<string, unknown>;
};

export type ReplayResult = {
  success: boolean;
  steps: string[];
  startedAt: string;
  finishedAt: string;
};
