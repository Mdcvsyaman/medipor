// core/security/page.tsx

"use client";

import React, { useState } from "react";
import { SecurityEngine } from "./securityEngine";
import { jwtSecurityAdapter } from "./adapters/jwtSecurityAdapter";

const engine = new SecurityEngine(jwtSecurityAdapter);

export default function SecurityPage() {
  const [input, setInput] = useState("");
  const [token, setToken] = useState("");
  const [result, setResult] = useState<any>(null);

  async function sign() {
    const t = await engine.sign({ sub: input });
    setToken(t);
    setResult(t);
  }

  async function verify() {
    const r = await engine.verify(token);
    setResult(r);
  }

  async function hash() {
    const r = await engine.hash(input);
    setResult(r);
  }

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-semibold">Security Demo</h1>

      <input
        className="border p-2 w-full"
        placeholder="value"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <div className="flex gap-4">
        <button className="px-4 py-2 bg-blue-600 text-white" onClick={sign}>
          Sign
        </button>
        <button className="px-4 py-2 bg-green-600 text-white" onClick={verify}>
          Verify
        </button>
        <button className="px-4 py-2 bg-purple-600 text-white" onClick={hash}>
          Hash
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
