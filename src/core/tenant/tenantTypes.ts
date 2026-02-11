export type Tenant = {
  id: string;
  name: string;
  plan: "free" | "pro" | "enterprise";
  createdAt: string;
};

export type TenantPlan = {
  name: "free" | "pro" | "enterprise";
  limits: Record<string, number>;
};
