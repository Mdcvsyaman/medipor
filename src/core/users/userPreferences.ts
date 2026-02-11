// core/users/userPreferences.ts

import { UserPreference } from "./userTypes";

export class UserPreferencesStore {
  private prefs = new Map<string, UserPreference[]>();

  set(pref: UserPreference) {
    const list = this.prefs.get(pref.userId) ?? [];
    const filtered = list.filter((p) => p.key !== pref.key);
    this.prefs.set(pref.userId, [...filtered, pref]);
  }

  get(userId: string): UserPreference[] {
    return this.prefs.get(userId) ?? [];
  }
}

export const userPreferencesStore = new UserPreferencesStore();
