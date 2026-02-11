// core/users/userTypes.ts

export type User = {
  id: string;
  email: string;
  name: string;
  roles: string[];
  createdAt: string;
  metadata?: Record<string, unknown>;
};

export type UserProfile = {
  userId: string;
  displayName?: string;
  avatarUrl?: string;
  bio?: string;
  timezone?: string;
  language?: string;
};

export type UserPreference = {
  userId: string;
  key: string;
  value: unknown;
};

export type UserSetting = {
  userId: string;
  key: string;
  value: unknown;
};
