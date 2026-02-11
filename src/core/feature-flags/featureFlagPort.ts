// core/feature-flags/featureFlagPort.ts

import { FeatureFlag } from "./featureFlagTypes";

export interface FeatureFlagPort {
  isEnabled(key: string): Promise<boolean>;
  getAll(): Promise<FeatureFlag[]>;
  setFlag?(key: string, enabled: boolean): Promise<void>;
}
