// src/core/shared/domainEvents.ts

export type DomainEvent = {
  type: string;
  payload: Record<string, unknown>;
  occurredAt: string;
};

export interface DomainEventBus {
  publish(event: DomainEvent): void;
}
