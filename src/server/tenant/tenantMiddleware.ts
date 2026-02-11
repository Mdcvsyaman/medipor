import { TenantEngine } from "../../tenant/tenantEngine";
import { tenantPlans } from "../../tenant/tenantPlan";
import { MockTelemetryAdapter } from "../../shared/adapters/mockTelemetryAdapter";
import { MockEventBusAdapter } from "../../shared/adapters/mockEventBusAdapter";

const telemetry = new MockTelemetryAdapter();
const events = new MockEventBusAdapter();

const port = {
  async getTenant(id: string) {
    return {
      id,
      name: "Demo Tenant",
      plan: "pro",
      createdAt: new Date().toISOString(),
    };
  },
  async getPlan(plan: string) {
    return tenantPlans[plan] ?? null;
  },
};

const engine = new TenantEngine(port, telemetry, events);

export async function tenantMiddleware(tenantId: string) {
  const tenant = await engine.getTenant(tenantId);
  if (!tenant || "code" in tenant) return null;

  const plan = await engine.getPlan(tenant.plan);
  if (!plan || "code" in plan) return null;

  return { tenant, plan };
}
