// core/feature-flags/featureFlagTypes.ts

export type FeatureFlag = {
  key: string;
  enabled: boolean;
  description?: string;
  metadata?: Record<string, unknown>;
};
