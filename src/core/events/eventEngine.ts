// core/events/eventEngine.ts

import { EventPort } from "./eventPort";
import { DomainEvent, EventPayload } from "./eventTypes";

export class EventEngine {
  private adapter: EventPort;

  constructor(adapter: EventPort) {
    this.adapter = adapter;
  }

  async emit(type: string, payload: EventPayload): Promise<DomainEvent> {
    const event: DomainEvent = {
      id: `evt-${Math.random().toString(36).slice(2, 10)}`,
      type,
      payload,
      timestamp: new Date().toISOString(),
    };

    await this.adapter.publish(event);
    return event;
  }

  async on(type: string, handler: (event: DomainEvent) => Promise<void>): Promise<void> {
    return this.adapter.subscribe(type, handler);
  }

  async all(): Promise<DomainEvent[]> {
    return this.adapter.getAll();
  }
}
