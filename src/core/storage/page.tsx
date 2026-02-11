// core/storage/page.tsx

"use client";

import React, { useState } from "react";
import { StorageEngine } from "./storageEngine";
import { localStorageAdapter } from "./adapters/localStorageAdapter";

const engine = new StorageEngine(localStorageAdapter);

export default function StoragePage() {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<any>(null);

  async function upload() {
    if (!file) return;
    const uploaded = await engine.uploadFile(file.name, file, file.type);
    setResult(uploaded);
  }

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-semibold">Storage Demo</h1>

      <input type="file" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />

      <button className="px-4 py-2 bg-blue-600 text-white" onClick={upload}>
        Upload
      </button>

      {result && (
        <pre className="text-xs bg-gray-100 p-4 rounded">
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}
