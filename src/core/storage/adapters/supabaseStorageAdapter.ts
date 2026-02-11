// core/storage/adapters/supabaseStorageAdapter.ts

import { StoragePort } from "../storagePort";
import { StoredFile } from "../storageTypes";

export class SupabaseStorageAdapter implements StoragePort {
  async upload(key: string, data: Blob | Buffer, contentType?: string): Promise<StoredFile> {
    return {
      key,
      url: `https://supabase.fake/${key}`,
      contentType,
    };
  }

  async download(): Promise<null> {
    return null;
  }

  async delete(): Promise<void> {}

  async getUrl(key: string): Promise<string | null> {
    return `https://supabase.fake/${key}`;
  }
}

export const supabaseStorageAdapter = new SupabaseStorageAdapter();
