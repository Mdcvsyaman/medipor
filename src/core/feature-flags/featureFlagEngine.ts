// core/feature-flags/featureFlagEngine.ts

import { FeatureFlagPort } from "./featureFlagPort";

export class FeatureFlagEngine {
  private adapter: FeatureFlagPort;

  constructor(adapter: FeatureFlagPort) {
    this.adapter = adapter;
  }

  async enabled(key: string): Promise<boolean> {
    return this.adapter.isEnabled(key);
  }

  async all() {
    return this.adapter.getAll();
  }

  async set(key: string, enabled: boolean) {
    if (!this.adapter.setFlag) {
      throw new Error("This feature flag adapter does not support writing");
    }
    return this.adapter.setFlag(key, enabled);
  }
}
