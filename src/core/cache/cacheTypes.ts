// core/cache/cacheTypes.ts

export type CacheEntry<T = unknown> = {
  key: string;
  value: T;
  expiresAt?: number;
};
