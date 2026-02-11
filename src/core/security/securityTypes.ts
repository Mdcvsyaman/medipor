// core/security/securityTypes.ts

export type TokenPayload = {
  sub: string;
  roles?: string[];
  exp?: number;
  metadata?: Record<string, unknown>;
};

export type HashResult = {
  hash: string;
  salt?: string;
};
