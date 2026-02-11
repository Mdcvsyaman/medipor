// core/queue/queuePort.ts

import { QueueMessage, QueueResult } from "./queueTypes";

export interface QueuePort {
  enqueue<T>(queue: string, payload: T): Promise<QueueMessage<T>>;
  dequeue<T>(queue: string): Promise<QueueMessage<T> | null>;
  ack(id: string): Promise<void>;
  size(queue: string): Promise<number>;
}
