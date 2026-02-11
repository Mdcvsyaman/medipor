import { RbacPort } from "../rbacPort";
import { Role, RoleDefinition } from "../rbacTypes";
import { createCoreError } from "../../shared/coreError";

export class StaticRbacAdapter implements RbacPort {
  constructor(private roles: RoleDefinition[]) {}

  async getRole(role: Role): Promise<RoleDefinition | ReturnType<typeof createCoreError>> {
    const found = this.roles.find((r) => r.role === role);
    if (!found) {
      return createCoreError("RBAC_ROLE_NOT_FOUND", "Role not found", { role });
    }
    return found;
  }

  async hasPermission(
    role: Role,
    action: string,
    resource: string
  ): Promise<boolean | ReturnType<typeof createCoreError>> {
    const found = this.roles.find((r) => r.role === role);
    if (!found) {
      return createCoreError("RBAC_ROLE_NOT_FOUND", "Role not found", { role });
    }

    return found.permissions.some(
      (p) => p.action === action && (p.resource === resource || p.resource === "all")
    );
  }
}
