import { RbacEngine } from "../../rbac/rbacEngine";
import { InMemoryRbacAdapter } from "../../rbac/adapters/inMemoryRbacAdapter";
import { MockTelemetryAdapter } from "../../shared/adapters/mockTelemetryAdapter";
import { MockEventBusAdapter } from "../../shared/adapters/mockEventBusAdapter";

const telemetry = new MockTelemetryAdapter();
const events = new MockEventBusAdapter();
const adapter = new InMemoryRbacAdapter();

const engine = new RbacEngine(adapter, telemetry, events);

export async function rbacMiddleware(role: string, action: string, resource: string) {
  const allowed = await engine.can(role as any, action, resource);
  return allowed === true;
}
