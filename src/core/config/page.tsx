// core/config/page.tsx

"use client";

import React, { useState } from "react";
import { ConfigEngine } from "./configEngine";
import { staticConfigAdapter } from "./adapters/staticConfigAdapter";

const engine = new ConfigEngine(staticConfigAdapter);

export default function ConfigPage() {
  const [key, setKey] = useState("");
  const [value, setValue] = useState("");
  const [result, setResult] = useState<any>(null);

  async function load() {
    const v = await engine.get(key);
    setResult(v);
  }

  async function save() {
    await engine.set(key, value);
    setResult(`Saved ${key}`);
  }

  async function loadAll() {
    const all = await engine.all();
    setResult(all);
  }

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-semibold">Config Demo</h1>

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
        <button className="px-4 py-2 bg-blue-600 text-white" onClick={load}>
          Get
        </button>
        <button className="px-4 py-2 bg-green-600 text-white" onClick={save}>
          Set
        </button>
        <button className="px-4 py-2 bg-gray-700 text-white" onClick={loadAll}>
          All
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
