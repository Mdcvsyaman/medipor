// core/config/adapters/mockConfigAdapter.ts

import { ConfigPort } from "../configPort";
import { ConfigValue } from "../configTypes";

export class MockConfigAdapter implements ConfigPort {
  private store: Record<string, ConfigValue> = {
    MOCK_KEY: "mock-value",
  };

  async get(key: string): Promise<ConfigValue> {
    return this.store[key] ?? null;
  }

  async set(key: string, value: ConfigValue): Promise<void> {
    this.store[key] = value;
  }

  async all(): Promise<Record<string, ConfigValue>> {
    return this.store;
  }
}

export const mockConfigAdapter = new MockConfigAdapter();
