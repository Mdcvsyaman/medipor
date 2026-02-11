// core/events/adapters/eventBusAdapter.ts

import { EventPort } from "../eventPort";
import { DomainEvent } from "../eventTypes";

export class EventBusAdapter implements EventPort {
  private events: DomainEvent[] = [];

  async publish(event: DomainEvent): Promise<void> {
    this.events.push(event);
  }

  async subscribe(): Promise<void> {}

  async getAll(): Promise<DomainEvent[]> {
    return this.events;
  }
}

export const eventBusAdapter = new EventBusAdapter();
