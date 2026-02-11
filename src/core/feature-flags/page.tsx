// core/feature-flags/page.tsx

"use client";

import React, { useState } from "react";
import { FeatureFlagEngine } from "./featureFlagEngine";
import { inMemoryFeatureFlagAdapter } from "./adapters/inMemoryFeatureFlagAdapter";

const engine = new FeatureFlagEngine(inMemoryFeatureFlagAdapter);

export default function FeatureFlagsPage() {
  const [key, setKey] = useState("new-dashboard");
  const [result, setResult] = useState<any>(null);

  async function check() {
    const enabled = await engine.enabled(key);
    setResult({ key, enabled });
  }

  async function toggle() {
    const current = await engine.enabled(key);
    await engine.set(key, !current);
    const updated = await engine.enabled(key);
    setResult({ key, enabled: updated });
  }

  async function loadAll() {
    const all = await engine.all();
    setResult(all);
  }

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-semibold">Feature Flags Demo</h1>

      <input
        className="border p-2 w-full"
        placeholder="flag key"
        value={key}
        onChange={(e) => setKey(e.target.value)}
      />

      <div className="flex gap-4">
        <button className="px-4 py-2 bg-blue-600 text-white" onClick={check}>
          Check
        </button>
        <button className="px-4 py-2 bg-green-600 text-white" onClick={toggle}>
          Toggle
        </button>
        <button className="px-4 py-2 bg-gray-700 text-white" onClick={loadAll}>
          All Flags
        </button>
      </div>

      {result && (
        <pre className="text-xs bg-gray-100 p-4 rounded">
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}
