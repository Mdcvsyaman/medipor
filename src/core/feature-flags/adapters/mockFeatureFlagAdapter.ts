// core/feature-flags/adapters/mockFeatureFlagAdapter.ts

import { FeatureFlagPort } from "../featureFlagPort";
import { FeatureFlag } from "../featureFlagTypes";

export class MockFeatureFlagAdapter implements FeatureFlagPort {
  private flags: FeatureFlag[] = [
    { key: "mock-flag", enabled: true },
  ];

  async isEnabled(): Promise<boolean> {
    return true;
  }

  async getAll(): Promise<FeatureFlag[]> {
    return this.flags;
  }

  async setFlag(): Promise<void> {}
}

export const mockFeatureFlagAdapter = new MockFeatureFlagAdapter();
