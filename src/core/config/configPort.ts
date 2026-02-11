// core/config/configPort.ts

import { ConfigValue } from "./configTypes";

export interface ConfigPort {
  get(key: string): Promise<ConfigValue>;
  set?(key: string, value: ConfigValue): Promise<void>;
  all(): Promise<Record<string, ConfigValue>>;
}
