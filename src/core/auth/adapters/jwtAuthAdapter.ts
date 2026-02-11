import { AuthPort } from "../authPort";
import { AuthCredentials, AuthToken, AuthUser } from "../authTypes";
import { createCoreError } from "../../shared/coreError";

export class JwtAuthAdapter implements AuthPort {
  constructor(private secret: string) {}

  async login(credentials: AuthCredentials): Promise<AuthToken | ReturnType<typeof createCoreError>> {
    try {
      return {
        token: "jwt-" + Buffer.from(credentials.email).toString("base64"),
        expiresAt: new Date(Date.now() + 3600_000).toISOString(),
      };
    } catch (err) {
      return createCoreError("AUTH_LOGIN_FAILED", "JWT login failed", { err });
    }
  }

  async verifyToken(token: string): Promise<AuthUser | ReturnType<typeof createCoreError>> {
    try {
      const decoded = Buffer.from(token.replace("jwt-", ""), "base64").toString("utf8");

      return {
        id: "jwt-user",
        email: decoded,
        role: "admin",
      };
    } catch (err) {
      return createCoreError("AUTH_TOKEN_INVALID", "JWT token invalid", { err });
    }
  }
}
