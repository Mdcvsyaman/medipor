// core/feature-flags/adapters/inMemoryFeatureFlagAdapter.ts

import { FeatureFlagPort } from "../featureFlagPort";
import { FeatureFlag } from "../featureFlagTypes";

export class InMemoryFeatureFlagAdapter implements FeatureFlagPort {
  private flags: Map<string, FeatureFlag> = new Map([
    ["new-dashboard", { key: "new-dashboard", enabled: false }],
    ["beta-mode", { key: "beta-mode", enabled: true }],
  ]);

  async isEnabled(key: string): Promise<boolean> {
    return this.flags.get(key)?.enabled ?? false;
  }

  async getAll(): Promise<FeatureFlag[]> {
    return [...this.flags.values()];
  }

  async setFlag(key: string, enabled: boolean): Promise<void> {
    const existing = this.flags.get(key);
    if (existing) {
      existing.enabled = enabled;
      this.flags.set(key, existing);
    } else {
      this.flags.set(key, { key, enabled });
    }
  }
}

export const inMemoryFeatureFlagAdapter = new InMemoryFeatureFlagAdapter();
