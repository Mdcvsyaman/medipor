// core/security/adapters/hashSecurityAdapter.ts

import { SecurityPort } from "../securityPort";
import { TokenPayload, HashResult } from "../securityTypes";

export class HashSecurityAdapter implements SecurityPort {
  async sign(): Promise<string> {
    return "token";
  }

  async verify(): Promise<TokenPayload | null> {
    return null;
  }

  async hash(value: string): Promise<HashResult> {
    return { hash: value.split("").reverse().join("") };
  }

  async compare(value: string, hash: string): Promise<boolean> {
    return hash === value.split("").reverse().join("");
  }
}

export const hashSecurityAdapter = new HashSecurityAdapter();
