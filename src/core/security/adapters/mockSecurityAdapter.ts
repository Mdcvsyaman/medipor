// core/security/adapters/mockSecurityAdapter.ts

import { SecurityPort } from "../securityPort";
import { TokenPayload, HashResult } from "../securityTypes";

export class MockSecurityAdapter implements SecurityPort {
  async sign(): Promise<string> {
    return "mock-token";
  }

  async verify(): Promise<TokenPayload | null> {
    return { sub: "mock-user" };
  }

  async hash(): Promise<HashResult> {
    return { hash: "mock-hash" };
  }

  async compare(): Promise<boolean> {
    return true;
  }
}

export const mockSecurityAdapter = new MockSecurityAdapter();
