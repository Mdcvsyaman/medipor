// core/observability2/security/jwtUtils.ts

export type JwtPayload = {
  sub: string;
  roles: string[];
  exp: number;
  [key: string]: unknown;
};

export function decodeJwt(token: string): JwtPayload | null {
  try {
    const [, payload] = token.split(".");
    const json = Buffer.from(payload, "base64").toString("utf8");
    return JSON.parse(json);
  } catch {
    return null;
  }
}

export function isJwtExpired(payload: JwtPayload) {
  return Date.now() / 1000 > payload.exp;
}
