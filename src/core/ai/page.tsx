// core/ai/page.tsx

"use client";

import React, { useState } from "react";
import { AiEngine } from "./aiEngine";
import { mockAiAdapter } from "./adapters/mockAiAdapter";

const engine = new AiEngine(mockAiAdapter);

export default function AiPage() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<any>(null);

  async function run() {
    const r = await engine.chat({
      messages: [{ role: "user", content: input }],
    });
    setResult(r);
  }

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-semibold">AI Demo</h1>

      <input
        className="border p-2 w-full"
        placeholder="ask something"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button className="px-4 py-2 bg-blue-600 text-white" onClick={run}>
        Send
      </button>

      {result && (
        <pre className="text-xs bg-gray-100 p-4 rounded">
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}
