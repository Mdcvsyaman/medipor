// core/cache/page.tsx

"use client";

import React, { useState } from "react";
import { CacheEngine } from "./cacheEngine";
import { inMemoryCacheAdapter } from "./adapters/inMemoryCacheAdapter";

const engine = new CacheEngine(inMemoryCacheAdapter);

export default function CachePage() {
  const [key, setKey] = useState("");
  const [value, setValue] = useState("");
  const [result, setResult] = useState<any>(null);

  async function save() {
    await engine.set(key, value, 60);
    setResult(`Saved: ${key}`);
  }

  async function load() {
    const v = await engine.get(key);
    setResult(v);
  }

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-semibold">Cache Demo</h1>

      <input
        className="border p-2 w-full"
        placeholder="key"
        value={key}
        onChange={(e) => setKey(e.target.value)}
      />

      <input
        className="border p-2 w-full"
        placeholder="value"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />

      <div className="flex gap-4">
        <button className="px-4 py-2 bg-blue-600 text-white" onClick={save}>
          Save
        </button>
        <button className="px-4 py-2 bg-green-600 text-white" onClick={load}>
          Load
        </button>
      </div>

      {result !== null && (
        <pre className="text-xs bg-gray-100 p-4 rounded">
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}
