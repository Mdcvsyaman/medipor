// core/storage/storageTypes.ts

export type StoredFile = {
  key: string;
  url?: string;
  size?: number;
  contentType?: string;
  metadata?: Record<string, unknown>;
};
