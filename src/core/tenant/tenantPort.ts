import { Tenant, TenantPlan } from "./tenantTypes";
import { CoreError } from "../shared/coreError";

export interface TenantPort {
  getTenant(id: string): Promise<Tenant | CoreError>;
  getPlan(plan: string): Promise<TenantPlan | CoreError>;
}
