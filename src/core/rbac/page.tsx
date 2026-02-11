"use client";

import React, { useState } from "react";
import { RbacEngine } from "./rbacEngine";
import { InMemoryRbacAdapter } from "./adapters/inMemoryRbacAdapter";

import { MockTelemetryAdapter } from "../shared/adapters/mockTelemetryAdapter";
import { MockEventBusAdapter } from "../shared/adapters/mockEventBusAdapter";

const telemetry = new MockTelemetryAdapter();
const events = new MockEventBusAdapter();
const adapter = new InMemoryRbacAdapter();

export default function RbacDemoPage() {
  const [role, setRole] = useState("admin");
  const [action, setAction] = useState("read");
  const [resource, setResource] = useState("all");
  const [result, setResult] = useState<any>(null);

  const engine = new RbacEngine(adapter, telemetry, events);

  async function check() {
    const res = await engine.can(role as any, action, resource);
    setResult(res);
  }

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-semibold">RBAC Demo</h1>

      <select className="border p-2 w-full" value={role} onChange={(e) => setRole(e.target.value)}>
        <option value="admin">Admin</option>
        <option value="doctor">Doctor</option>
        <option value="patient">Patient</option>
        <option value="support">Support</option>
      </select>

      <input
        className="border p-2 w-full"
        value={action}
        onChange={(e) => setAction(e.target.value)}
      />

      <input
        className="border p-2 w-full"
        value={resource}
        onChange={(e) => setResource(e.target.value)}
      />

      <button className="px-4 py-2 bg-purple-600 text-white" onClick={check}>
        Check
      </button>

      {result !== null && (
        <pre className="text-xs bg-gray-100 p-4 rounded">
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}
