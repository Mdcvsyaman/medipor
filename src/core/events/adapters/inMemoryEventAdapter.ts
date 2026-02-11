// core/events/adapters/inMemoryEventAdapter.ts

import { EventPort } from "../eventPort";
import { DomainEvent } from "../eventTypes";

export class InMemoryEventAdapter implements EventPort {
  private events: DomainEvent[] = [];
  private handlers = new Map<string, ((event: DomainEvent) => Promise<void>)[]>();

  async publish(event: DomainEvent): Promise<void> {
    this.events.push(event);

    const list = this.handlers.get(event.type) ?? [];
    for (const handler of list) {
      await handler(event);
    }
  }

  async subscribe(type: string, handler: (event: DomainEvent) => Promise<void>): Promise<void> {
    const list = this.handlers.get(type) ?? [];
    this.handlers.set(type, [...list, handler]);
  }

  async getAll(): Promise<DomainEvent[]> {
    return this.events;
  }
}

export const inMemoryEventAdapter = new InMemoryEventAdapter();
