// core/metrics/page.tsx

"use client";

import React, { useState } from "react";
import { MetricsEngine } from "./metricsEngine";
import { inMemoryMetricsAdapter } from "./adapters/inMemoryMetricsAdapter";

const engine = new MetricsEngine(inMemoryMetricsAdapter);

export default function MetricsPage() {
  const [metric, setMetric] = useState("");
  const [value, setValue] = useState("1");
  const [result, setResult] = useState<any>(null);

  async function inc() {
    await engine.inc(metric);
    setResult(`Incremented ${metric}`);
  }

  async function gauge() {
    await engine.gauge(metric, Number(value));
    setResult(`Gauge set for ${metric}`);
  }

  async function hist() {
    await engine.hist(metric, Number(value));
    setResult(`Histogram recorded for ${metric}`);
  }

  async function loadAll() {
    const all = await engine.all();
    setResult(all);
  }

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-semibold">Metrics Demo</h1>

      <input
        className="border p-2 w-full"
        placeholder="metric name"
        value={metric}
        onChange={(e) => setMetric(e.target.value)}
      />

      <input
        className="border p-2 w-full"
        placeholder="value"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />

      <div className="flex gap-4">
        <button className="px-4 py-2 bg-blue-600 text-white" onClick={inc}>
          Increment
        </button>
        <button className="px-4 py-2 bg-green-600 text-white" onClick={gauge}>
          Gauge
        </button>
        <button className="px-4 py-2 bg-purple-600 text-white" onClick={hist}>
          Histogram
        </button>
        <button className="px-4 py-2 bg-gray-700 text-white" onClick={loadAll}>
          Load All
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
