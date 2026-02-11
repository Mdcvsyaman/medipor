// core/security/securityPort.ts

import { TokenPayload, HashResult } from "./securityTypes";

export interface SecurityPort {
  sign(payload: TokenPayload): Promise<string>;
  verify(token: string): Promise<TokenPayload | null>;
  hash(value: string): Promise<HashResult>;
  compare(value: string, hash: string): Promise<boolean>;
}
