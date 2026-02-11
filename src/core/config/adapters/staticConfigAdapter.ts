// core/config/adapters/staticConfigAdapter.ts

import { ConfigPort } from "../configPort";
import { ConfigValue } from "../configTypes";

export class StaticConfigAdapter implements ConfigPort {
  private store: Record<string, ConfigValue>;

  constructor(initial: Record<string, ConfigValue>) {
    this.store = initial;
  }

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

export const staticConfigAdapter = new StaticConfigAdapter({
  APP_NAME: "Medipor",
  MODE: "development",
});
