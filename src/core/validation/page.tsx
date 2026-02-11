// core/validation/page.tsx

"use client";

import React, { useState } from "react";
import { ValidationEngine } from "./validationEngine";
import { mockValidationAdapter } from "./adapters/mockValidationAdapter";

const engine = new ValidationEngine(mockValidationAdapter);

export default function ValidationPage() {
  const [json, setJson] = useState("");
  const [result, setResult] = useState<any>(null);

  async function run() {
    const data = json ? JSON.parse(json) : {};
    const r = await engine.validate({}, data);
    setResult(r);
  }

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-semibold">Validation Demo</h1>

      <textarea
        className="border p-2 w-full"
        placeholder="JSON data"
        value={json}
        onChange={(e) => setJson(e.target.value)}
      />

      <button className="px-4 py-2 bg-blue-600 text-white" onClick={run}>
        Validate
      </button>

      {result && (
        <pre className="text-xs bg-gray-100 p-4 rounded">
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}
