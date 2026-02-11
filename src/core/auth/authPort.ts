import { AuthCredentials, AuthToken, AuthUser } from "./authTypes";
import { CoreError } from "../shared/coreError";

export interface AuthPort {
  login(credentials: AuthCredentials): Promise<AuthToken | CoreError>;
  verifyToken(token: string): Promise<AuthUser | CoreError>;
}
