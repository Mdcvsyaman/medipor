"use client";

import React, { useState } from "react";
import { AuthEngine } from "./authEngine";
import { InMemoryAuthAdapter } from "./adapters/inMemoryAuthAdapter";

import { MockTelemetryAdapter } from "../shared/adapters/mockTelemetryAdapter";
import { MockEventBusAdapter } from "../shared/adapters/mockEventBusAdapter";

const telemetry = new MockTelemetryAdapter();
const events = new MockEventBusAdapter();
const adapter = new InMemoryAuthAdapter();

export default function AuthDemoPage() {
  const [email, setEmail] = useState("admin@demo.com");
  const [password, setPassword] = useState("1234");
  const [result, setResult] = useState<any>(null);

  const engine = new AuthEngine(adapter, telemetry, events);

  async function handleLogin() {
    const res = await engine.login({ email, password });
    setResult(res);
  }

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-semibold">Auth Demo</h1>

      <input
        className="border p-2 w-full"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        className="border p-2 w-full"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        className="px-4 py-2 bg-blue-600 text-white"
        onClick={handleLogin}
      >
        Login
      </button>

      {result && (
        <pre className="text-xs bg-gray-100 p-4 rounded">
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}
