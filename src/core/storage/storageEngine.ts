// core/storage/storageEngine.ts

import { StoragePort } from "./storagePort";
import { StoredFile } from "./storageTypes";

export class StorageEngine {
  private adapter: StoragePort;

  constructor(adapter: StoragePort) {
    this.adapter = adapter;
  }

  async uploadFile(key: string, data: Blob | Buffer, contentType?: string): Promise<StoredFile> {
    return this.adapter.upload(key, data, contentType);
  }

  async downloadFile(key: string): Promise<Blob | Buffer | null> {
    return this.adapter.download(key);
  }

  async deleteFile(key: string): Promise<void> {
    return this.adapter.delete(key);
  }

  async getPublicUrl(key: string): Promise<string | null> {
    return this.adapter.getUrl(key);
  }
}
