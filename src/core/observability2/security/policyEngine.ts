// core/observability2/security/policyEngine.ts

export type PolicyRule = {
  id: string;
  resource: string;
  action: string;
  rolesAllowed: string[];
};

export class PolicyEngine {
  private rules: PolicyRule[] = [];

  register(rule: PolicyRule) {
    if (this.rules.find((r) => r.id === rule.id)) {
      throw new Error(`Policy rule already exists: ${rule.id}`);
    }
    this.rules.push(rule);
  }

  can(role: string, resource: string, action: string): boolean {
    return this.rules.some(
      (r) =>
        r.resource === resource &&
        r.action === action &&
        r.rolesAllowed.includes(role)
    );
  }

  list() {
    return this.rules;
  }
}

export const policyEngine = new PolicyEngine();
