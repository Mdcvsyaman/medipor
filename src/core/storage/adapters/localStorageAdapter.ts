// core/storage/adapters/localStorageAdapter.ts

import { StoragePort } from "../storagePort";
import { StoredFile } from "../storageTypes";

export class LocalStorageAdapter implements StoragePort {
  private store = new Map<string, Buffer>();

  async upload(key: string, data: Blob | Buffer, contentType?: string): Promise<StoredFile> {
    const buffer = data instanceof Buffer ? data : Buffer.from(await data.arrayBuffer());
    this.store.set(key, buffer);

    return {
      key,
      size: buffer.length,
      contentType,
    };
  }

  async download(key: string): Promise<Buffer | null> {
    return this.store.get(key) ?? null;
  }

  async delete(key: string): Promise<void> {
    this.store.delete(key);
  }

  async getUrl(): Promise<string | null> {
    return null;
  }
}

export const localStorageAdapter = new LocalStorageAdapter();
