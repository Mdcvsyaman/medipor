import { AuthEngine } from "../../auth/authEngine";
import { MockTelemetryAdapter } from "../../shared/adapters/mockTelemetryAdapter";
import { MockEventBusAdapter } from "../../shared/adapters/mockEventBusAdapter";
import { InMemoryAuthAdapter } from "../../auth/adapters/inMemoryAuthAdapter";

const telemetry = new MockTelemetryAdapter();
const events = new MockEventBusAdapter();
const adapter = new InMemoryAuthAdapter();

const engine = new AuthEngine(adapter, telemetry, events);

export async function verifyJwt(token: string) {
  const result = await engine.verifyToken(token);

  if ("code" in result) {
    return null;
  }

  return result;
}
