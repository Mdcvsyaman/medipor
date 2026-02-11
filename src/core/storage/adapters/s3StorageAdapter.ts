// core/storage/adapters/s3StorageAdapter.ts

import { StoragePort } from "../storagePort";
import { StoredFile } from "../storageTypes";

export class S3StorageAdapter implements StoragePort {
  async upload(key: string, data: Blob | Buffer, contentType?: string): Promise<StoredFile> {
    return {
      key,
      url: `https://s3.fake.amazonaws.com/${key}`,
      contentType,
    };
  }

  async download(): Promise<null> {
    return null;
  }

  async delete(): Promise<void> {}

  async getUrl(key: string): Promise<string | null> {
    return `https://s3.fake.amazonaws.com/${key}`;
  }
}

export const s3StorageAdapter = new S3StorageAdapter();
