// core/queue/adapters/inMemoryQueueAdapter.ts

import { QueuePort } from "../queuePort";
import { QueueMessage } from "../queueTypes";

export class InMemoryQueueAdapter implements QueuePort {
  private queues = new Map<string, QueueMessage[]>();

  async enqueue<T>(queue: string, payload: T): Promise<QueueMessage<T>> {
    const msg: QueueMessage<T> = {
      id: `msg-${Math.random().toString(36).slice(2, 10)}`,
      payload,
      createdAt: new Date().toISOString(),
    };

    const list = this.queues.get(queue) ?? [];
    this.queues.set(queue, [...list, msg]);

    return msg;
  }

  async dequeue<T>(queue: string): Promise<QueueMessage<T> | null> {
    const list = this.queues.get(queue) ?? [];
    if (list.length === 0) return null;

    const [msg, ...rest] = list;
    this.queues.set(queue, rest);
    return msg as QueueMessage<T>;
  }

  async ack(): Promise<void> {}

  async size(queue: string): Promise<number> {
    return (this.queues.get(queue) ?? []).length;
  }
}

export const inMemoryQueueAdapter = new InMemoryQueueAdapter();
