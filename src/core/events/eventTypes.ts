// core/events/eventTypes.ts

export type EventPayload = Record<string, unknown>;

export type DomainEvent = {
  id: string;
  type: string;
  payload: EventPayload;
  timestamp: string;
};
