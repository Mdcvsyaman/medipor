export class MockCacheAdapter {
  private store = new Map<string, unknown>();

  async get(key: string) {
    return this.store.get(key);
  }

  async set(key: string, value: unknown) {
    this.store.set(key, value);
  }
}
