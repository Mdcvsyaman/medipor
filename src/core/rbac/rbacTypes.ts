export type Role = "admin" | "doctor" | "patient" | "support";

export type Permission = {
  action: string;
  resource: string;
};

export type RoleDefinition = {
  role: Role;
  permissions: Permission[];
};
