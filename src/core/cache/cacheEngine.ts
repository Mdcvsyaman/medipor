// core/cache/cacheEngine.ts

import { CachePort } from "./cachePort";

export class CacheEngine {
  private adapter: CachePort;

  constructor(adapter: CachePort) {
    this.adapter = adapter;
  }

  async get<T>(key: string): Promise<T | null> {
    return this.adapter.get<T>(key);
  }

  async set<T>(key: string, value: T, ttlSeconds?: number): Promise<void> {
    return this.adapter.set(key, value, ttlSeconds);
  }

  async delete(key: string): Promise<void> {
    return this.adapter.delete(key);
  }

  async clear(): Promise<void> {
    return this.adapter.clear();
  }
}
