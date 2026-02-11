// core/events/page.tsx

"use client";

import React, { useState } from "react";
import { EventEngine } from "./eventEngine";
import { inMemoryEventAdapter } from "./adapters/inMemoryEventAdapter";

const engine = new EventEngine(inMemoryEventAdapter);

engine.on("UserCreated", async (evt) => {
  console.log("Handled UserCreated:", evt);
});

export default function EventsPage() {
  const [type, setType] = useState("UserCreated");
  const [payload, setPayload] = useState("");
  const [result, setResult] = useState<any>(null);

  async function emit() {
    const parsed = payload ? JSON.parse(payload) : {};
    const evt = await engine.emit(type, parsed);
    setResult(evt);
  }

  async function loadAll() {
    const all = await engine.all();
    setResult(all);
  }

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-semibold">Events Demo</h1>

      <input
        className="border p-2 w-full"
        placeholder="event type"
        value={type}
        onChange={(e) => setType(e.target.value)}
      />

      <textarea
        className="border p-2 w-full"
        placeholder='payload (JSON)'
        value={payload}
        onChange={(e) => setPayload(e.target.value)}
      />

      <div className="flex gap-4">
        <button className="px-4 py-2 bg-blue-600 text-white" onClick={emit}>
          Emit Event
        </button>
        <button className="px-4 py-2 bg-gray-700 text-white" onClick={loadAll}>
          Load All Events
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
