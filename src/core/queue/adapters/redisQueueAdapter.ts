// core/queue/adapters/redisQueueAdapter.ts

import { QueuePort } from "../queuePort";
import { QueueMessage } from "../queueTypes";

export class RedisQueueAdapter implements QueuePort {
  async enqueue<T>(queue: string, payload: T): Promise<QueueMessage<T>> {
    return {
      id: `redis-${Math.random().toString(36).slice(2, 10)}`,
      payload,
      createdAt: new Date().toISOString(),
    };
  }

  async dequeue(): Promise<null> {
    return null;
  }

  async ack(): Promise<void> {}

  async size(): Promise<number> {
    return 0;
  }
}

export const redisQueueAdapter = new RedisQueueAdapter();
