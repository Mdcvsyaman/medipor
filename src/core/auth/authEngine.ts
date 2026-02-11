import { EngineTemplate } from "../shared/engineTemplate";
import { AuthPort } from "./authPort";
import { AuthCredentials, AuthToken, AuthUser } from "./authTypes";
import { CoreError } from "../shared/coreError";

export class AuthEngine extends EngineTemplate {
  constructor(
    private port: AuthPort,
    telemetry,
    events
  ) {
    super(telemetry, events);
  }

  async login(credentials: AuthCredentials): Promise<AuthToken | CoreError> {
    this.log("info", "auth.login.started", { email: credentials.email });

    const result = await this.port.login(credentials);

    if ("code" in result) {
      this.log("error", "auth.login.failed", { reason: result.code });
      return this.error("AUTH_LOGIN_FAILED", "Login failed", { details: result });
    }

    this.event("auth.login.success", { email: credentials.email });
    return result;
  }

  async verifyToken(token: string): Promise<AuthUser | CoreError> {
    this.log("info", "auth.verify.started");

    const result = await this.port.verifyToken(token);

    if ("code" in result) {
      this.log("error", "auth.verify.failed", { reason: result.code });
      return this.error("AUTH_TOKEN_INVALID", "Token invalid", { details: result });
    }

    return result;
  }
}
