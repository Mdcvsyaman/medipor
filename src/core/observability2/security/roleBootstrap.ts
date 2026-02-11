// core/observability2/security/roleBootstrap.ts

import { policyEngine } from "./policyEngine";

export function bootstrapDefaultRoles() {
  policyEngine.register({
    id: "view-events",
    resource: "events",
    action: "read",
    rolesAllowed: ["admin", "observer"],
  });

  policyEngine.register({
    id: "view-metrics",
    resource: "metrics",
    action: "read",
    rolesAllowed: ["admin", "observer"],
  });

  policyEngine.register({
    id: "view-incidents",
    resource: "incidents",
    action: "read",
    rolesAllowed: ["admin", "observer"],
  });

  policyEngine.register({
    id: "execute-playbook",
    resource: "playbook",
    action: "execute",
    rolesAllowed: ["admin"],
  });

  policyEngine.register({
    id: "execute-remediation",
    resource: "remediation",
    action: "execute",
    rolesAllowed: ["admin"],
  });
}
