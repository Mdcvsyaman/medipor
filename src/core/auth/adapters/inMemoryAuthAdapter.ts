import { AuthPort } from "../authPort";
import { AuthCredentials, AuthToken, AuthUser } from "../authTypes";
import { createCoreError } from "../../shared/coreError";

export class InMemoryAuthAdapter implements AuthPort {
  private users: AuthUser[] = [
    { id: "1", email: "admin@demo.com", role: "admin" },
    { id: "2", email: "doctor@demo.com", role: "doctor" },
  ];

  async login(credentials: AuthCredentials): Promise<AuthToken | ReturnType<typeof createCoreError>> {
    const user = this.users.find((u) => u.email === credentials.email);

    if (!user) {
      return createCoreError("AUTH_USER_NOT_FOUND", "User not found");
    }

    return {
      token: "mock-token-" + user.id,
      expiresAt: new Date(Date.now() + 3600_000).toISOString(),
    };
  }

  async verifyToken(token: string): Promise<AuthUser | ReturnType<typeof createCoreError>> {
    const id = token.replace("mock-token-", "");
    const user = this.users.find((u) => u.id === id);

    if (!user) {
      return createCoreError("AUTH_TOKEN_INVALID", "Invalid token");
    }

    return user;
  }
}
