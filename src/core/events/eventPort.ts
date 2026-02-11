// core/events/eventPort.ts

import { DomainEvent } from "./eventTypes";

export interface EventPort {
  publish(event: DomainEvent): Promise<void>;
  subscribe(type: string, handler: (event: DomainEvent) => Promise<void>): Promise<void>;
  getAll(): Promise<DomainEvent[]>;
}
