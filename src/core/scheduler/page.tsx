// core/scheduler/page.tsx

"use client";

import React, { useState } from "react";
import { SchedulerEngine } from "./schedulerEngine";
import { inMemorySchedulerAdapter } from "./adapters/inMemorySchedulerAdapter";

const engine = new SchedulerEngine(inMemorySchedulerAdapter);

export default function SchedulerPage() {
  const [name, setName] = useState("");
  const [cron, setCron] = useState("* * * * *");
  const [result, setResult] = useState<any>(null);

  async function register() {
    const job = await engine.registerJob({
      name,
      cron,
      enabled: true,
    });
    setResult(job);
  }

  async function run() {
    const jobs = await engine.listJobs();
    if (jobs.length === 0) return;
    const r = await engine.runJob(jobs[0].id);
    setResult(r);
  }

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-semibold">Scheduler Demo</h1>

      <input
        className="border p-2 w-full"
        placeholder="job name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className="border p-2 w-full"
        placeholder="cron"
        value={cron}
        onChange={(e) => setCron(e.target.value)}
      />

      <div className="flex gap-4">
        <button className="px-4 py-2 bg-blue-600 text-white" onClick={register}>
          Register Job
        </button>
        <button className="px-4 py-2 bg-green-600 text-white" onClick={run}>
          Run First Job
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
