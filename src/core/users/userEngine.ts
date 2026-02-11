// core/users/userEngine.ts

import { UserPort } from "./userPort";
import { User, UserProfile, UserPreference, UserSetting } from "./userTypes";

export class UserEngine {
  private adapter: UserPort;

  constructor(adapter: UserPort) {
    this.adapter = adapter;
  }

  async createUser(email: string, name: string, roles: string[] = ["user"]): Promise<User> {
    return this.adapter.createUser({
      email,
      name,
      roles,
      metadata: {},
    });
  }

  async getUser(id: string): Promise<User | null> {
    return this.adapter.getUserById(id);
  }

  async getUserByEmail(email: string): Promise<User | null> {
    return this.adapter.getUserByEmail(email);
  }

  async updateProfile(profile: UserProfile): Promise<UserProfile> {
    return this.adapter.updateProfile(profile);
  }

  async getProfile(userId: string): Promise<UserProfile | null> {
    return this.adapter.getProfile(userId);
  }

  async setPreference(pref: UserPreference): Promise<void> {
    return this.adapter.setPreference(pref);
  }

  async getPreferences(userId: string): Promise<UserPreference[]> {
    return this.adapter.getPreferences(userId);
  }

  async setSetting(setting: UserSetting): Promise<void> {
    return this.adapter.setSetting(setting);
  }

  async getSettings(userId: string): Promise<UserSetting[]> {
    return this.adapter.getSettings(userId);
  }
}
