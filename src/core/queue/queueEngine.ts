// core/queue/queueEngine.ts

import { QueuePort } from "./queuePort";
import { QueueMessage, QueueResult } from "./queueTypes";

export class QueueEngine {
  private adapter: QueuePort;

  constructor(adapter: QueuePort) {
    this.adapter = adapter;
  }

  async send<T>(queue: string, payload: T): Promise<QueueMessage<T>> {
    return this.adapter.enqueue(queue, payload);
  }

  async receive<T>(queue: string): Promise<QueueMessage<T> | null> {
    return this.adapter.dequeue(queue);
  }

  async ack(id: string): Promise<void> {
    return this.adapter.ack(id);
  }

  async size(queue: string): Promise<number> {
    return this.adapter.size(queue);
  }
}
