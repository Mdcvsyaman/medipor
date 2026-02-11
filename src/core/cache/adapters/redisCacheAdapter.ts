// core/cache/adapters/redisCacheAdapter.ts

import { CachePort } from "../cachePort";

export class RedisCacheAdapter implements CachePort {
  async get(): Promise<null> {
    return null;
  }

  async set(): Promise<void> {}

  async delete(): Promise<void> {}

  async clear(): Promise<void> {}
}

export const redisCacheAdapter = new RedisCacheAdapter();
