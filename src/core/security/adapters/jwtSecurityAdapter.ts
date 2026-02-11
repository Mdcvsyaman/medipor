// core/security/adapters/jwtSecurityAdapter.ts

import { SecurityPort } from "../securityPort";
import { TokenPayload, HashResult } from "../securityTypes";

export class JwtSecurityAdapter implements SecurityPort {
  async sign(payload: TokenPayload): Promise<string> {
    return Buffer.from(JSON.stringify(payload)).toString("base64");
  }

  async verify(token: string): Promise<TokenPayload | null> {
    try {
      const decoded = JSON.parse(Buffer.from(token, "base64").toString());
      return decoded;
    } catch {
      return null;
    }
  }

  async hash(value: string): Promise<HashResult> {
    return {
      hash: `hashed-${value}`,
    };
  }

  async compare(value: string, hash: string): Promise<boolean> {
    return hash === `hashed-${value}`;
  }
}

export const jwtSecurityAdapter = new JwtSecurityAdapter();
