// core/users/mockUserAdapter.ts

import { UserPort } from "./userPort";
import { User, UserProfile, UserPreference, UserSetting } from "./userTypes";
import { userPreferencesStore } from "./userPreferences";
import { userSettingsStore } from "./userSettings";

export class MockUserAdapter implements UserPort {
  private users = new Map<string, User>();
  private profiles = new Map<string, UserProfile>();

  async createUser(user: Omit<User, "id" | "createdAt">): Promise<User> {
    const id = `usr-${Math.random().toString(36).slice(2, 10)}`;
    const newUser: User = {
      ...user,
      id,
      createdAt: new Date().toISOString(),
    };
    this.users.set(id, newUser);
    return newUser;
  }

  async getUserById(id: string): Promise<User | null> {
    return this.users.get(id) ?? null;
  }

  async getUserByEmail(email: string): Promise<User | null> {
    return [...this.users.values()].find((u) => u.email === email) ?? null;
  }

  async updateProfile(profile: UserProfile): Promise<UserProfile> {
    this.profiles.set(profile.userId, profile);
    return profile;
  }

  async getProfile(userId: string): Promise<UserProfile | null> {
    return this.profiles.get(userId) ?? null;
  }

  async setPreference(pref: UserPreference): Promise<void> {
    userPreferencesStore.set(pref);
  }

  async getPreferences(userId: string): Promise<UserPreference[]> {
    return userPreferencesStore.get(userId);
  }

  async setSetting(setting: UserSetting): Promise<void> {
    userSettingsStore.set(setting);
  }

  async getSettings(userId: string): Promise<UserSetting[]> {
    return userSettingsStore.get(userId);
  }
}

export const mockUserAdapter = new MockUserAdapter();
