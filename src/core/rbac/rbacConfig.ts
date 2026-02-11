import { RoleDefinition } from "./rbacTypes";

export const roleDefinitions: RoleDefinition[] = [
  {
    role: "admin",
    permissions: [
      { action: "read", resource: "all" },
      { action: "write", resource: "all" },
    ],
  },
  {
    role: "doctor",
    permissions: [
      { action: "read", resource: "patient" },
      { action: "write", resource: "prescription" },
    ],
  },
  {
    role: "patient",
    permissions: [
      { action: "read", resource: "self" },
    ],
  },
  {
    role: "support",
    permissions: [
      { action: "read", resource: "tickets" },
      { action: "write", resource: "tickets" },
    ],
  },
];
