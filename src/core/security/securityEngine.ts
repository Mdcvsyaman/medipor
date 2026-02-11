// core/security/securityEngine.ts

import { SecurityPort } from "./securityPort";
import { TokenPayload, HashResult } from "./securityTypes";

export class SecurityEngine {
  private adapter: SecurityPort;

  constructor(adapter: SecurityPort) {
    this.adapter = adapter;
  }

  async sign(payload: TokenPayload): Promise<string> {
    return this.adapter.sign(payload);
  }

  async verify(token: string): Promise<TokenPayload | null> {
    return this.adapter.verify(token);
  }

  async hash(value: string): Promise<HashResult> {
    return this.adapter.hash(value);
  }

  async compare(value: string, hash: string): Promise<boolean> {
    return this.adapter.compare(value, hash);
  }
}
