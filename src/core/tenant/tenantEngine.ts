import { EngineTemplate } from "../shared/engineTemplate";
import { TenantPort } from "./tenantPort";
import { Tenant, TenantPlan } from "./tenantTypes";
import { CoreError } from "../shared/coreError";

export class TenantEngine extends EngineTemplate {
  constructor(
    private port: TenantPort,
    telemetry,
    events
  ) {
    super(telemetry, events);
  }

  async getTenant(id: string): Promise<Tenant | CoreError> {
    this.log("info", "tenant.get.started", { id });
    const result = await this.port.getTenant(id);

    if ("code" in result) {
      return this.error("TENANT_NOT_FOUND", "Tenant not found", { id });
    }

    return result;
  }

  async getPlan(plan: string): Promise<TenantPlan | CoreError> {
    this.log("info", "tenant.plan.get.started", { plan });
    const result = await this.port.getPlan(plan);

    if ("code" in result) {
      return this.error("TENANT_PLAN_NOT_FOUND", "Tenant plan not found", { plan });
    }

    return result;
  }
}
