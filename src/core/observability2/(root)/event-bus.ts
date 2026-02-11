// core/observability2/event-bus.ts

import { UnifiedEvent } from "./types";

export type EventListener = (event: UnifiedEvent) => void | Promise<void>;

export class ObservabilityEventBus {
  private listeners = new Map<string, EventListener[]>();

  subscribe(type: string, listener: EventListener) {
    if (!this.listeners.has(type)) {
      this.listeners.set(type, []);
    }
    this.listeners.get(type)!.push(listener);
  }

  async publish(event: UnifiedEvent) {
    const listeners = this.listeners.get(event.type) || [];
    for (const listener of listeners) {
      await listener(event);
    }
  }
}

export const obsEventBus = new ObservabilityEventBus();
