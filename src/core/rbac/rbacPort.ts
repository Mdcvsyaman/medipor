import { RoleDefinition, Role } from "./rbacTypes";
import { CoreError } from "../shared/coreError";

export interface RbacPort {
  getRole(role: Role): Promise<RoleDefinition | CoreError>;
  hasPermission(
    role: Role,
    action: string,
    resource: string
  ): Promise<boolean | CoreError>;
}
