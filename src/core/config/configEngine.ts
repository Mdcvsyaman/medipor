// core/config/configEngine.ts

import { ConfigPort } from "./configPort";
import { ConfigValue } from "./configTypes";

export class ConfigEngine {
  private adapter: ConfigPort;

  constructor(adapter: ConfigPort) {
    this.adapter = adapter;
  }

  async get(key: string): Promise<ConfigValue> {
    return this.adapter.get(key);
  }

  async set(key: string, value: ConfigValue): Promise<void> {
    if (!this.adapter.set) {
      throw new Error("This config adapter does not support writing");
    }
    return this.adapter.set(key, value);
  }

  async all(): Promise<Record<string, ConfigValue>> {
    return this.adapter.all();
  }
}
