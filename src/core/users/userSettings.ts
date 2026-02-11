// core/users/userSettings.ts

import { UserSetting } from "./userTypes";

export class UserSettingsStore {
  private settings = new Map<string, UserSetting[]>();

  set(setting: UserSetting) {
    const list = this.settings.get(setting.userId) ?? [];
    const filtered = list.filter((s) => s.key !== setting.key);
    this.settings.set(setting.userId, [...filtered, setting]);
  }

  get(userId: string): UserSetting[] {
    return this.settings.get(userId) ?? [];
  }
}

export const userSettingsStore = new UserSettingsStore();
