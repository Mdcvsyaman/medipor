import { TenantPlan } from "./tenantTypes";

export const tenantPlans: Record<string, TenantPlan> = {
  free: {
    name: "free",
    limits: {
      users: 1,
      storage: 1,
    },
  },
  pro: {
    name: "pro",
    limits: {
      users: 10,
      storage: 50,
    },
  },
  enterprise: {
    name: "enterprise",
    limits: {
      users: 9999,
      storage: 1000,
    },
  },
};
