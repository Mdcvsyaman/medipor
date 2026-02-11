// core/integrations/page.tsx

"use client";

import React, { useState } from "react";
import { IntegrationEngine } from "./integrationEngine";
import { hisAdapter } from "./adapters/hisAdapter";

const engine = new IntegrationEngine(hisAdapter);

export default function IntegrationsPage() {
  const [patientId, setPatientId] = useState("p-1");
  const [result, setResult] = useState<any>(null);

  async function load() {
    const patient = await engine.getPatient(patientId);
    const appointments = await engine.getAppointments(patientId);
    const studies = await engine.getImageStudies(patientId);

    setResult({ patient, appointments, studies });
  }

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-semibold">Integrations Demo</h1>

      <input
        className="border p-2 w-full"
        placeholder="patient id"
        value={patientId}
        onChange={(e) => setPatientId(e.target.value)}
      />

      <button className="px-4 py-2 bg-blue-600 text-white" onClick={load}>
        Load Data
      </button>

      {result && (
        <pre className="text-xs bg-gray-100 p-4 rounded">
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}
