import { EngineTemplate } from "../shared/engineTemplate";
import { RbacPort } from "./rbacPort";
import { Role } from "./rbacTypes";
import { CoreError } from "../shared/coreError";

export class RbacEngine extends EngineTemplate {
  constructor(
    private port: RbacPort,
    telemetry,
    events
  ) {
    super(telemetry, events);
  }

  async can(role: Role, action: string, resource: string): Promise<boolean | CoreError> {
    this.log("info", "rbac.check.started", { role, action, resource });

    const result = await this.port.hasPermission(role, action, resource);

    if (result instanceof CoreError || (typeof result === "object" && "code" in result)) {
      return this.error("RBAC_CHECK_FAILED", "RBAC permission check failed", {
        role,
        action,
        resource,
      });
    }

    this.metric("rbac_check", 1);
    return result;
  }
}
