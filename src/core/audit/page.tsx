// core/audit/page.tsx

"use client";

import React, { useState } from "react";
import { AuditEngine } from "./auditEngine";
import { inMemoryAuditAdapter } from "./adapters/inMemoryAuditAdapter";

const engine = new AuditEngine(inMemoryAuditAdapter);

export default function AuditPage() {
  const [actor, setActor] = useState("user-1");
  const [action, setAction] = useState("access");
  const [resource, setResource] = useState("patient/123");
  const [result, setResult] = useState<any>(null);

  async function log() {
    const entry = await engine.log(actor, action as any, resource);
    setResult(entry);
  }

  async function loadAll() {
    const all = await engine.list();
    setResult(all);
  }

  async function filter() {
    const filtered = await engine.filter(action as any);
    setResult(filtered);
  }

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-semibold">Audit Demo</h1>

      <input
        className="border p-2 w-full"
        placeholder="actor"
        value={actor}
        onChange={(e) => setActor(e.target.value)}
      />

      <input
        className="border p-2 w-full"
        placeholder="action"
        value={action}
        onChange={(e) => setAction(e.target.value)}
      />

      <input
        className="border p-2 w-full"
        placeholder="resource"
        value={resource}
        onChange={(e) => setResource(e.target.value)}
      />

      <div className="flex gap-4">
        <button className="px-4 py-2 bg-blue-600 text-white" onClick={log}>
          Log
        </button>
        <button className="px-4 py-2 bg-gray-700 text-white" onClick={loadAll}>
          All
        </button>
        <button className="px-4 py-2 bg-green-600 text-white" onClick={filter}>
          Filter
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
