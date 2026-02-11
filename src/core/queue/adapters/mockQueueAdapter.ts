// core/queue/adapters/mockQueueAdapter.ts

import { QueuePort } from "../queuePort";
import { QueueMessage } from "../queueTypes";

export class MockQueueAdapter implements QueuePort {
  private store: QueueMessage[] = [];

  async enqueue<T>(queue: string, payload: T): Promise<QueueMessage<T>> {
    const msg: QueueMessage<T> = {
      id: `mock-${Math.random().toString(36).slice(2, 10)}`,
      payload,
      createdAt: new Date().toISOString(),
    };
    this.store.push(msg);
    return msg;
  }

  async dequeue<T>(): Promise<QueueMessage<T> | null> {
    return (this.store.shift() as QueueMessage<T>) ?? null;
  }

  async ack(): Promise<void> {}

  async size(): Promise<number> {
    return this.store.length;
  }
}

export const mockQueueAdapter = new MockQueueAdapter();
