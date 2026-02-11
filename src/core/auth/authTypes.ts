export type AuthCredentials = {
  email: string;
  password: string;
};

export type AuthToken = {
  token: string;
  expiresAt: string;
};

export type AuthUser = {
  id: string;
  email: string;
  role: string;
};
