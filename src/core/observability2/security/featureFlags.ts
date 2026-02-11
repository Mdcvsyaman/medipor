// core/observability2/security/featureFlags.ts

export type FeatureFlag = {
  key: string;
  enabled: boolean;
};

export class FeatureFlags {
  private flags = new Map<string, boolean>();

  setFlag(key: string, enabled: boolean) {
    this.flags.set(key, enabled);
  }

  isEnabled(key: string) {
    return this.flags.get(key) ?? false;
  }

  list() {
    return [...this.flags.entries()].map(([key, enabled]) => ({ key, enabled }));
  }
}

export const featureFlags = new FeatureFlags();
