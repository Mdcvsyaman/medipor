// core/config/adapters/envConfigAdapter.ts

import { ConfigPort } from "../configPort";
import { ConfigValue } from "../configTypes";

export class EnvConfigAdapter implements ConfigPort {
  async get(key: string): Promise<ConfigValue> {
    return process.env[key] ?? null;
  }

  async all(): Promise<Record<string, ConfigValue>> {
    const out: Record<string, ConfigValue> = {};
    for (const k of Object.keys(process.env)) {
      out[k] = process.env[k] ?? null;
    }
    return out;
  }
}

export const envConfigAdapter = new EnvConfigAdapter();
