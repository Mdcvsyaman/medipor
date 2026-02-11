// core/feature-flags/adapters/remoteFeatureFlagAdapter.ts

import { FeatureFlagPort } from "../featureFlagPort";
import { FeatureFlag } from "../featureFlagTypes";

export class RemoteFeatureFlagAdapter implements FeatureFlagPort {
  private flags: FeatureFlag[] = [
    { key: "remote-ab-test", enabled: true },
  ];

  async isEnabled(key: string): Promise<boolean> {
    return this.flags.find((f) => f.key === key)?.enabled ?? false;
  }

  async getAll(): Promise<FeatureFlag[]> {
    return this.flags;
  }

  async setFlag(): Promise<void> {}
}

export const remoteFeatureFlagAdapter = new RemoteFeatureFlagAdapter();
