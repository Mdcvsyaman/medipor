// core/observability2/security/rbacClient.ts

export type UserIdentity = {
  id: string;
  roles: string[];
};

export class RbacClient {
  hasRole(user: UserIdentity, role: string) {
    return user.roles.includes(role);
  }

  hasAnyRole(user: UserIdentity, roles: string[]) {
    return roles.some((r) => user.roles.includes(r));
  }

  hasAllRoles(user: UserIdentity, roles: string[]) {
    return roles.every((r) => user.roles.includes(r));
  }
}

export const rbacClient = new RbacClient();
