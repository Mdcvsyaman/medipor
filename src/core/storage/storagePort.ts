// core/storage/storagePort.ts

import { StoredFile } from "./storageTypes";

export interface StoragePort {
  upload(key: string, data: Blob | Buffer, contentType?: string): Promise<StoredFile>;
  download(key: string): Promise<Blob | Buffer | null>;
  delete(key: string): Promise<void>;
  getUrl(key: string): Promise<string | null>;
}
