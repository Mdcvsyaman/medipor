// core/replay/page.tsx

"use client";

import React, { useState } from "react";
import { ReplayEngine } from "./replayEngine";
import { inMemoryReplayAdapter } from "./adapters/inMemoryReplayAdapter";

const adapter = inMemoryReplayAdapter;
const engine = new ReplayEngine(adapter);

// seed demo events
adapter.addEvent("stream-1", {
  id: "evt-1",
  type: "PatientCreated",
  timestamp: new Date().toISOString(),
  payload: { patientId: "p1" },
});

adapter.addEvent("stream-1", {
  id: "evt-2",
  type: "VisitStarted",
  timestamp: new Date().toISOString(),
  payload: { patientId: "p1" },
});

export default function ReplayPage() {
  const [streamId, setStreamId] = useState("stream-1");
  const [result, setResult] = useState<any>(null);

  async function run() {
    const r = await engine.replayStream(streamId);
    setResult(r);
  }

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-semibold">Replay Demo</h1>

      <input
        className="border p-2 w-full"
        placeholder="stream id"
        value={streamId}
        onChange={(e) => setStreamId(e.target.value)}
      />

      <button className="px-4 py-2 bg-blue-600 text-white" onClick={run}>
        Replay Stream
      </button>

      {result && (
        <pre className="text-xs bg-gray-100 p-4 rounded">
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}
