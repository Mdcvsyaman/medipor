// core/queue/queueTypes.ts

export type QueueMessage<T = unknown> = {
  id: string;
  payload: T;
  createdAt: string;
};

export type QueueResult = {
  id: string;
  success: boolean;
  timestamp: string;
  details?: string;
};
