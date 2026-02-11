// src/features/observability/event-bus.ts

import {
  ObservabilityPanelState,
  PanelEvent,
  PanelId,
} from './state';

type PanelEventType = PanelEvent['type'];

interface SubscriptionFilter {
  panelId?: PanelId;
  types?: PanelEventType[];
}

interface Subscription {
  id: string;
  handler: (event: PanelEvent) => void;
  filter?: SubscriptionFilter;
}

export class InMemoryObservabilityEventBus {
  private subscriptions: Map<string, Subscription> = new Map();

  publish(event: PanelEvent): void {
    for (const sub of this.subscriptions.values()) {
      if (!this.matchesFilter(event, sub.filter)) continue;
      try {
        sub.handler(event);
      } catch (err) {
        console.error('[ObservabilityEventBus] handler error', err);
      }
    }
  }

  subscribe(
    handler: (event: PanelEvent) => void,
    options?: SubscriptionFilter
  ): () => void {
    const id = this.generateId();
    const subscription: Subscription = {
      id,
      handler,
      filter: options,
    };
    this.subscriptions.set(id, subscription);

    return () => {
      this.subscriptions.delete(id);
    };
  }

  private matchesFilter(
    event: PanelEvent,
    filter?: SubscriptionFilter
  ): boolean {
    if (!filter) return true;

    if (filter.panelId && event.meta.panelId !== filter.panelId) {
      return false;
    }

    if (filter.types && !filter.types.includes(event.type)) {
      return false;
    }

    return true;
  }

  private generateId(): string {
    return `sub_${Math.random().toString(36).slice(2)}_${Date.now()}`;
  }
}

export const observabilityEventBus = new InMemoryObservabilityEventBus();
