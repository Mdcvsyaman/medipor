// core/logger/page.tsx

"use client";

import React, { useState } from "react";
import { LoggerEngine } from "./loggerEngine";
import { consoleLoggerAdapter } from "./adapters/consoleLoggerAdapter";

const engine = new LoggerEngine(consoleLoggerAdapter);

export default function LoggerPage() {
  const [message, setMessage] = useState("");
  const [result, setResult] = useState<any>(null);

  async function logInfo() {
    const entry = await engine.info(message);
    setResult(entry);
  }

  async function loadAll() {
    const all = await engine.getAll();
    setResult(all);
  }

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-semibold">Logger Demo</h1>

      <input
        className="border p-2 w-full"
        placeholder="log message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <div className="flex gap-4">
        <button className="px-4 py-2 bg-blue-600 text-white" onClick={logInfo}>
          Log Info
        </button>
        <button className="px-4 py-2 bg-gray-700 text-white" onClick={loadAll}>
          Load All Logs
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
